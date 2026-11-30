import { Router } from "express";
import { bookingController } from "./booking.controller";
import Auth from "../../middleware/auth.middleware";

const router=Router()

router.post('/',Auth("attendee","organizer"),bookingController.createBooking)
router.get('/',Auth("attendee","organizer"),bookingController.getBookings)
router.patch('/:id/cancel', Auth("attendee", "organizer"), bookingController.cancelBooking);
export const bookingRoute=router