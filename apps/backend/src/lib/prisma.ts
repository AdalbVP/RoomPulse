import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"
import { config } from "../config"

const pool = new Pool({
  connectionString: config.databaseUrl,
})

// Managed databases (like Neon) close idle connections on their own.
// Without this handler node-postgres treats that as an unhandled error and the process crashes.
pool.on("error", (err) => {
  console.error("Idle database connection error:", err.message)
})

const adapter = new PrismaPg(pool)

export const prisma = new PrismaClient({
  adapter
})
