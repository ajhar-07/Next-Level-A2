import { pool } from "../../config/db";
import AppError from "../../utils/AppError";
import type { IBooking } from "./booking.interface";

const createBookingIntoDB=async(payload:IBooking,attendee_id:number)=>{
 const {event_id,tickets_booked}=payload
    if(!Number.isInteger(event_id) || event_id<1){
        throw new AppError(400,"Invalid event ID")
    }
    
    if(!Number.isInteger(tickets_booked) || tickets_booked<1){
        throw new AppError(400,"Ticket booked must be at lest one")
    }

    const client= await pool.connect()

    try {
        await client.query("BEGIN")
        const eventResult= await client.query(`
            SELECT * FROM events WHERE id=$1 FOR UPDATE`,[event_id])
           
            if(!eventResult.rows[0]){
             throw new AppError(404,"Event is not found")
            }

          if(eventResult.rows[0].organizer_id===attendee_id){
             throw new AppError(403,"You cannot book your own event");
          }
         
          if(new Date(eventResult.rows[0].date).getTime()<=Date.now()){
               throw new AppError(400, "This event date has already passed");
          }

          if(eventResult.rows[0].available_seats<tickets_booked){
             throw new AppError(400,"Insufficient available seats for this event");
          }

          await client.query(`
            UPDATE events SET available_seats = available_seats - $1, 
             updated_at = NOW()
            WHERE id=$2
            
            `,[tickets_booked,event_id])

            const bookingResult= await client.query(`
                INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
                VALUES($1,$2,$3,
                 (SELECT price FROM events WHERE id = $1) * $3::INTEGER,
                'confirmed'
            )
                RETURNING * 
           
                `, [event_id, attendee_id, tickets_booked])

                await client.query(`COMMIT`)

                return bookingResult
    } catch (error) {
          await client.query("ROLLBACK");
            throw error;
    }
    finally{
     client.release()
    }
}

const getMyBookingsFromDB= async(attendee_id:number)=>{
const result= await pool.query(`
    
    SELECT bookings.*,json_build_object(
    'id',events.id,
    'title',events.title,
    'date',events.date,
    'location',events.location) AS event FROM bookings JOIN events ON bookings.event_id=events.id
    WHERE  bookings.attendee_id = $1 ORDER BY  bookings.created_at DESC`,[attendee_id])
return result 
}

const cancelBookingFromDB=async(id:number,attendee_id:number)=>{
const client= await pool.connect()
try {
    await client.query("BEGIN")
    const bookingResult=await client.query(`
        SELECT bookings.*,
        events.date AS event_date FROM bookings
        JOIN events ON bookings.event_id=events.id WHERE bookings.id=$1
        FOR UPDATE OF bookings,events
        `,[id])

        if(!bookingResult.rows[0]){
            throw new AppError(404,"Booking not found")
        }

        if(bookingResult.rows[0].attendee_id !== attendee_id){
            throw new AppError(403,"You are not authorized to cancel this booking")
        }

        if(bookingResult.rows[0].status==="cancelled"){
            throw new AppError(409,"Booking already cancelled")
        }

        if(new Date(bookingResult.rows[0].event_date).getTime()<=Date.now()){

            throw new AppError(400,"cannot cancel booking after event has started")
        }

        const result= await client.query(`
            UPDATE bookings SET status='cancelled',
               updated_at=NOW() WHERE id=$1
               RETURNING id, event_id, attendee_id, tickets_booked,
            total_price, status, created_at, updated_at`,[id])

            await client.query(`
                UPDATE events SET available_seats = available_seats + $1,
                  updated_at = NOW() WHERE id=$2`,
                [bookingResult.rows[0].tickets_booked,bookingResult.rows[0].event_id])

                await client.query("COMMIT")
                return result
                      
} catch (error) {
      await client.query("ROLLBACK")
    throw error
}
finally{
     client.release()
}

}
export const bookingService={createBookingIntoDB,getMyBookingsFromDB,cancelBookingFromDB}