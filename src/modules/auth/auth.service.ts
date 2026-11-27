import { Result } from "pg";
import { pool } from "../../config/db";
import type { AUInterface, LOGInterface } from "./auth.interface";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import config from "../../config/env";
const signupUserIntoDB= async(payload:AUInterface)=>{
    const {name,email,password,role="attendee"}=payload

    const user= await pool.query(`
        SELECT id FROM users WHERE email=$1`,[email])

       

    if(user.rows.length>0){
        throw new Error ("email already registered")

    }

 const HashPassword=await bcrypt.hash(password,10)

    const result= await pool.query(`
        INSERT INTO users (name,email,password,role)
        VALUES($1,$2,$3,$4)
        RETURNING id,name,email,role,created_at,updated_at
        `,[name,email,HashPassword,role])

        return result
}

const loginUserIntoDB= async(payload:LOGInterface)=>{

    const {email,password}=payload

    if(!email || !password){
        throw new Error ("email & password required")
    }

     const user= await pool.query(`
           SELECT id,name,email,password,role FROM users WHERE email=$1

        `,[email])

   if(user.rows.length===0){
        throw new Error("Invelid email or password")
}
   
const matchPassword= await bcrypt.compare(password,user.rows[0].password)


if(!matchPassword){
     throw new Error("Invelid email or password")
}

const jwtPayload={
    id:user.rows[0].id,
    role:user.rows[0].role
}

const expiresIn = (config.jwt_expires_in || "7d") as NonNullable<jwt.SignOptions["expiresIn"]>;

const options: jwt.SignOptions = {
    expiresIn
};

const Token=jwt.sign(
    jwtPayload,
    config.jwt_secret as jwt.Secret,
    options
  )

  return{token:Token,
    user:{
    id:user.rows[0].id,
    name:user.rows[0].name,
    email : user.rows[0].email,
    role:user.rows[0].role,
  }}

}



export const authService={signupUserIntoDB,loginUserIntoDB}