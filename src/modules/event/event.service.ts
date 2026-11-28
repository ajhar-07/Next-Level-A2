import { pool } from "../../config/db";
import type { IEvent } from "./event.interface";


const createEventIntoDB=async(payload:IEvent,organizer_id:number)=>{
     const {title,description,category,date,location,total_seats,price}=payload
    const result = await pool.query(`
            INSERT INTO events (title,description,category,date,location,total_seats, available_seats,price,organizer_id)
             VALUES($1,$2,$3,$4,$5,$6,$6,$7,$8)
                RETURNING *
        `,[title,description,category,date,location,total_seats,price,organizer_id])

        return result
}

const getAllUserFromDB=async()=>{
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
        return result
}

export const eventService={createEventIntoDB,getAllUserFromDB,getSingleEventFromDB}