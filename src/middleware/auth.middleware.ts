import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types";
import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config/env";

const Auth=(...roles:Role[])=>{


    return async (req:Request,res:Response,next:NextFunction)=>{
        try {
            const token = req.headers.authorization
            if(!token){
                return res.status(401).json({
                    success:false,
                    message:"you are not authorized"
                })
            }
        const accessToken=token.startsWith("Bearer ") ? token.split(" ")[1]:token

        if (!accessToken){
            return res.status(401).json({
                success:false,
                message:"Invalid Token"
            })
        }
    const decoded=jwt.verify(accessToken,config.jwt_secret) as JwtPayload &{id:number,role:Role}

    if(  typeof decoded.id !== "number" ||!["attendee", "organizer"].includes(decoded.role)){

        return res.status(401).json({
            success:false,
            message:"Invalid Token"
        })
    }
  
    if(roles.length &&  !roles.includes(decoded.role)){

      return  res.status(403).json({
            success:false,
            message:"You dont have the permission"
        })

    }

    req.user={
        id:decoded.id,
        role:decoded.role
    }

    next()
        } catch (error) {
            next(error)
        }
    }
}

export default Auth