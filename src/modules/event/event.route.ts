import { Router } from "express";
import { eventController } from "./event.controller";
import Auth from "../../middleware/auth.middleware";

const router=Router()

router.post('/', Auth("organizer"),eventController.createEvent)
router.get('/',eventController.getAllEvents)
router.get('/:id',eventController.getSingleEvent)
router.patch('/:id',Auth("organizer"),eventController.updateEvent)
router.delete('/:id',Auth("organizer"),eventController.DeleteEvent)
export const eventRouter=router