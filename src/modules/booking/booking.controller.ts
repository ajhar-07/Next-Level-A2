import type { NextFunction, Request, Response } from "express";
import AppError from "../../utils/AppError";
import { bookingService } from "./booking.service";
import { userInfo } from "node:os";

const createBooking= async(req:Request,res:Response,next:NextFunction)=>{

try {
    
     const result= await bookingService.createBookingIntoDB(req.body,req.user!.id)
    res.status(201).json({
        success:true,
        message:"Ticked booked successfully",
        data:result?.rows[0]
    })
} catch (error) {
    next(error)
}

}
const getBookings= async(req:Request,res:Response,next:NextFunction)=>{

    try {
        const result= await bookingService.getMyBookingsFromDB(req.user!.id)
        res.status(200).json({
            success:true,
            message:"all bookings founded successfully",
            data:result.rows
        })
    } catch (error) {
        next(error)
    }
}

const cancelBooking=async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const id=Number(req.params.id)

         if (!Number.isInteger(id)||id <= 0) {
        throw new AppError(400, "Invalid booking id")
        }

        const result= await bookingService.cancelBookingFromDB(id,req.user!.id)

        res.status(200).json({
            success:true,
            message:"Booking cancelled successfully",
            data:result.rows[0]
        })
    } catch (error) {
        next(error)
    }
}
export const bookingController={createBooking,getBookings,cancelBooking}