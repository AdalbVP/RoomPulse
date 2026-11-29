import { z } from "zod"
import { ServiceStatus } from "@prisma/client"
import { isValidRoom } from "../domain/rooms"

// /status only chooses HOW a ticket is delivered.
// PREPARING (initial state) and COMPLETED (set by /complete) are not valid targets here.
const deliveryStatuses = [
  ServiceStatus.LIGHT,
  ServiceStatus.TRAY,
  ServiceStatus.CART,
] as const

export const createTicketSchema = z.object({
  roomNumber: z
    .number()
    .int("roomNumber must be a whole number")
    .refine(isValidRoom, "That room does not exist in this hotel"),
})

export const ticketIdParamsSchema = z.object({
  id: z.uuid("id must be a valid UUID"),
})

export const updateStatusSchema = z.object({
  status: z.enum(deliveryStatuses),
})
