import type { JwtPayload } from "jsonwebtoken";
import { Role } from './index';



declare global{
    namespace Express {
        interface Request {
            user?: JwtPayload &{
                id:number,
                role:Role
            }
        }
    }
}

export{}