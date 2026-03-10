"use server"
import { prisma } from "@/db/db"
import { createUserSchema } from "@/schemas/user"
import { CreateUser } from "@/types/idex"
import bcrypt from "bcryptjs"

export async function createUser(data: CreateUser) {
  try {
    const user = createUserSchema.parse(data)
    const hashedPassword = await bcrypt.hash(user.password, 10)
    await prisma.user.create({
      data: {
        name: user.name,
        password: hashedPassword,
        isAdmin: user.isAdmin,
      },
    })
    return { success: true, message: "User created successfully" }
  } catch (error) {
    return { success: false, message: "Failed to create user" }
  }
}
