import type { Request, Response } from "express";
import { authService } from "./auth.service";
import { pool } from "../../config/db";
import { Result } from "pg";

const signupUser=async(req:Request,res:Response)=>{

    try {
        const result= await authService.signupUserIntoDB(req.body)
        res.status(201).json({
        success:true,
        message:"user register successfully",
        data:result.rows[0]
        })
    } catch (error:any) {
        res.status(404).json({
            success:false,
            message:"user not found",
            error:error?.message
        })
    }
}

const loginUser= async(req:Request,res:Response)=>{
       const result=await authService.loginUserIntoDB(req.body)
   try {
    res.status(200).json({
        success:true,
        message:"login successfully",
        data:result
    })
   } catch (error:any) {
        res.status(404).json({
            success:false,
            message:"user not found",
            error:error?.message
        })
    }
}

export const authController={signupUser,loginUser}