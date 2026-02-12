import { router } from "@/trpc/init";
import { furnitureRouter } from "../routers/furniture";

export const appRouter = router({
  furniture: furnitureRouter,
});

export type AppRouter = typeof appRouter;