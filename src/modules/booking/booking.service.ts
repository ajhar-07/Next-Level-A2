import type { IBooking } from "./booking.interface";

const createBookingIntoDB=async(payload:IBooking,id:number)=>{
 const {event_id,tickets_booked}=payload


}

export const bookingService={createBookingIntoDB}