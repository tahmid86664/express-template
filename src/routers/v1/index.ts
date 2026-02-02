import { Router, type Router as RouterType } from "express";
import userRouter from "./user.router";

const router: RouterType = Router();

router.use("/users", userRouter);

export default router;
