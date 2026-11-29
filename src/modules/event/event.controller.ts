import type { NextFunction, Request, Response } from "express";
import { eventService } from './event.service';
import { Result } from 'pg';
import AppError from "../../utils/AppError";

const createEvent=async(req:Request,res:Response,next:NextFunction)=>{
try {
    
    const result= await eventService.createEventIntoDB(req.body,req.user!.id)
    res.status(201).json({
        success:true,
        message:"Event created successfully",
        data:result.rows[0]
    })
} catch (error) {
    next(error)
}

}


const getAllEvents=async(req:Request,res:Response,next:NextFunction)=>{
    try {
        
        const result= await eventService.getAllEventsFromDB()
         res.status(200).json({
            success:true,
            message:"All Events founded successfully",
            data:result.rows
         })
    } catch (error) {
        next(error)
    }
}


const getSingleEvent=async(req:Request,res:Response,next:NextFunction)=>{

    try {
        const id=Number(req.params.id)

      if(!Number.isInteger(id) || id<=0){

          throw new AppError(400, "Invalid ID");
     }
        const result= await eventService.getSingleEventFromDB(id)
    

    

        res.status(200).json({
            success:true,
            message:"Event founded successfully",
            data:result.rows[0]
        })
    } catch (error) {
       next(error) 
    }
}

const updateEvent= async(req:Request,res:Response,next:NextFunction)=>{
try {
    const id=Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError(400, "Invalid ID")}

   const eventResult= await eventService.getSingleEventFromDB(id)
   if(eventResult.rows[0].organizer_id !==req.user?.id){
    throw new AppError(403,"you are not authorized to update this event")
   }
   const result= await eventService.updateEventIntoDB(req.body,id)
    res.status(200).json({
        success:true,
        message:"Event updated successfully",
        data:result.rows[0]
    })
} catch (error) {
    next(error)
}

}
const DeleteEvent= async(req:Request,res:Response,next:NextFunction)=>{
try {
    const id=Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
      throw new AppError(400, "Invalid ID")}

   const eventResult= await eventService.getSingleEventFromDB(id)
   if(eventResult.rows[0].organizer_id !==req.user?.id){
    throw new AppError(403,"you are not authorized to delete this event")
   }
   const result= await eventService.deleteEventFromDB(id)
    res.status(200).json({
        success:true,
        message:"Event Deleted successfully",
        data:result.rows[0]
    })
} catch (error) {
    next(error)
}

}

export const eventController={createEvent,getAllEvents,getSingleEvent,updateEvent,DeleteEvent}
