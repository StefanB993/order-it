import { createUserSchema } from "@/schemas/user"
import z from "zod"

export type CreateUser = z.infer<typeof createUserSchema>
