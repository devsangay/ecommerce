import ws from 'ws'
import { PrismaClient } from '../generated/client'
import { PrismaNeon } from '@prisma/adapter-neon'
import { neonConfig } from '@neondatabase/serverless'

const prismaClientSingleton = () => {
  neonConfig.webSocketConstructor = ws
  const connectionString = `${process.env.DATABASE_URL}`

  // FIX: Pass the config object directly to avoid the 'Pool' type error
  const adapter = new PrismaNeon({ connectionString })
  
  return new PrismaClient({ adapter })
}

// Reuse the globalThis pattern to block HMR from creating new pools
// const globalForPrisma = globalThis as unknown as {
//   prisma: ReturnType<typeof prismaClientSingleton> | undefined
// }

// 1. Declare the type based on your custom client
type CustomPrismaClient = ReturnType<typeof prismaClientSingleton>

const globalForPrisma = globalThis as unknown as {
  prisma: CustomPrismaClient | undefined
}

const prisma = globalForPrisma.prisma ?? prismaClientSingleton() as CustomPrismaClient;

export default prisma

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
