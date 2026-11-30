import { Router } from "express";
import { bookingController } from "./booking.controller";
import Auth from "../../middleware/auth.middleware";

const router=Router()

router.post('/',Auth("attendee","organizer"),bookingController.createBooking)

export const bookingRoute=router