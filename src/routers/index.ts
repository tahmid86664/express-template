import { Router, type Router as RouterType } from "express";
import v1Router from "./v1";
// import v2Router from "./v2"; // Uncomment when v2 is ready

/**
 * Main API Router
 * Version-based routing structure
 */
const router: RouterType = Router();

router.use("/v1", v1Router);
// router.use("/v2", v2Router); // Uncomment when v2 is ready

router.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running",
    timestamp: new Date().toISOString(),
  });
});

export default router;
