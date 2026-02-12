import prisma from "@/lib/prisma"
import { initTRPC } from "@trpc/server"
import superjson from "superjson";

// Create context to share Prisma with all procedures
export const createTRPCContext = async () => {
    return { db: prisma }
}

const t = initTRPC.context<typeof createTRPCContext>().create({
    transformer: superjson, // Handles Dates and Decimals automatically
});

export const router = t.router;
export const publicProcedure = t.procedure;