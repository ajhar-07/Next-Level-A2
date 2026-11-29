import type { NextFunction, Request, Response } from "express";
import AppError from "../../utils/AppError";
import { bookingService } from "./booking.service";

const createBooking= async(req:Request,res:Response,next:NextFunction)=>{

try {
     const{event_id,tickets_booked}=req.body
     if(!Number.isInteger(event_id) || event_id<=0 || !Number.isInteger(tickets_booked) || tickets_booked<=0){

        throw new AppError(400,"Invalid event ID")
     }

     const result= await bookingService.createBookingIntoDB(req.body,req.user!.id)
    res.status(201).json({
        success:true,
        message:"Ticked booked successfully"
    })
} catch (error) {
    next(error)
}

}

export const bookingController={createBooking}