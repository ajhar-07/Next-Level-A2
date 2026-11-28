import type { NextFunction, Request, Response } from "express";
import { eventService } from './event.service';
import { Result } from 'pg';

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
        
        const result= await eventService.getAllUserFromDB()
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
         return res.status(400).json({
            success:false,
            message:"Invalid ID"
        })
     }
        const result= await eventService.getSingleEventFromDB(id)
    
        if(!result.rows[0]){
        return res.status(404).json({
            success:false,
            message:"Event not found"
        })
     }

    

        res.status(200).json({
            success:true,
            message:"Event founded successfully",
            data:result.rows[0]
        })
    } catch (error) {
       next(error) 
    }
}

export const eventController={createEvent,getAllEvents,getSingleEvent}
