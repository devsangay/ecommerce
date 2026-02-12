import { appRouter } from "@/server/api/root";
import { createTRPCContext } from "./init";

export async function createCaller() {
    const context = await createTRPCContext();
    return appRouter.createCaller(context);
}