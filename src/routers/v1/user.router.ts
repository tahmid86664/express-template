import { Router, type Router as RouterType } from "express";
import { userController } from "@controllers/user.controller";
import { validate } from "@middlewares/validation.middleware";
import {
  createUserSchema,
  updateUserSchema,
  userIdParamSchema,
} from "@schemas/user.schema";

const router: RouterType = Router();

router.post(
  "/",
  validate(createUserSchema, "body"),
  userController.createUser.bind(userController),
);

router.get("/", userController.getAllUsers.bind(userController));

router.get(
  "/:id",
  validate(userIdParamSchema, "params"),
  userController.getUserById.bind(userController),
);

router.put(
  "/:id",
  validate(userIdParamSchema, "params"),
  validate(updateUserSchema, "body"),
  userController.updateUser.bind(userController),
);

router.delete(
  "/:id",
  validate(userIdParamSchema, "params"),
  userController.deleteUser.bind(userController),
);

export default router;
