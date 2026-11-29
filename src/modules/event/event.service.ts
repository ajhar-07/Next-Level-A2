import { pool } from "../../config/db";
import AppError from "../../utils/AppError";
import type { IEvent, IUpdateEvent } from "./event.interface";





const createEventIntoDB=async(payload:IEvent,organizer_id:number)=>{
     const {title,description,category,date,location,total_seats,price}=payload
    const result = await pool.query(`
            INSERT INTO events (title,description,category,date,location,total_seats, available_seats,price,organizer_id)
             VALUES($1,$2,$3,$4,$5,$6,$6,$7,$8)
                RETURNING *
        `,[title,description,category,date,location,total_seats,price,organizer_id])

        return result
}

const getAllEventsFromDB=async()=>{
    const result= await pool.query(`
          SELECT * FROM events
        ORDER BY created_at DESC
        `)
        return result
}

const getSingleEventFromDB=async(id:number)=>{
     const result= await pool.query(`
        SELECT events.*,
        json_build_object('id',users.id,
        'name',users.name,
        'email',users.email) AS organizer FROM events JOIN users ON events.organizer_id=users.id WHERE events.id=$1`,[id])
     
        if (!result.rows[0]) {
    throw new AppError(404, "Event not found");
}
      
        return result
}

const updateEventIntoDB= async(payload:IUpdateEvent,id:number)=>{
         const {title,description,category,date,location,total_seats,price}=payload
       
         if(Object.keys(payload).length===0){
                throw new AppError(400,"at least one field is required for update")
         }

        const eventResult= await pool.query(`
                SELECT id FROM events WHERE id=$1`,[id])
        
        if(!eventResult.rows[0]){
                throw new AppError(404,"Event not found")
        }        
         const SoldResult= await pool.query(`
         SELECT COALESCE(SUM(tickets_booked), 0) AS sold FROM bookings
         WHERE event_id = $1 AND status = 'confirmed'
                `,[id])

          const sold=Number(SoldResult.rows[0].sold)  
          
         if(total_seats !==undefined && total_seats<sold) {
                throw new AppError(400,"total seats cannot be less then tickets")
         }

         const result= await pool.query(`
                UPDATE events SET title = COALESCE($1,title),
                description = COALESCE($2,description),
                category = COALESCE($3,category),
                date = COALESCE($4,date),
                location = COALESCE($5,location),
                total_seats = COALESCE($6,total_seats),
                available_seats= CASE WHEN $6::INT IS NOT NULL 
                THEN $6::INT-$8::INT ELSE available_seats END,
                price = COALESCE($7,price),
                updated_at=NOW()
                WHERE id=$9 
                RETURNING*

                `,[title??null,description??null,category??null,date??null,location??null,total_seats??null,price??null,sold,id])

                return result
}

const deleteEventFromDB=async(id:number)=>{
       const bookingResult= await pool.query(
        `
        SELECT id FROM bookings WHERE event_id=$1 AND status='confirmed'
        `,[id]
       )

       if(bookingResult.rows.length>0){
        throw new AppError(400,"you cannot delete the event with confirm bookings")
       }
      
       const result= await pool.query(`
        
        DELETE FROM events WHERE id=$1 RETURNING *`,[id])
        return result
}
export const eventService={createEventIntoDB,getAllEventsFromDB,getSingleEventFromDB,updateEventIntoDB,deleteEventFromDB}