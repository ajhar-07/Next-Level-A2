import type {  NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

const errorHandler=(err:any,req:Request,res:Response,next:NextFunction)=>{
       
    if(err instanceof jwt.TokenExpiredError){

        return res.status(401).json({
          success:false,
          message:"token expired"
        })
    }

    if(err instanceof jwt.JsonWebTokenError){
        return res.status(401).json({
            success:false,
            message:"Invalid token"
        })
    }
    return res.status(500).json({
        success:false,
        message:err.message || "Internal server error"
    })
       
}

export default errorHandler