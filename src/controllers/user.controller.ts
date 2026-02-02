import { Response, NextFunction } from "express";
import { CustomRequest } from "../types/express.types";
import { userService } from "@services/user.service";
import { sendSuccess } from "@utils/response.util";

/**
 * User Controller - Handles HTTP requests and responses
 */
export class UserController {
  async createUser(
    req: CustomRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const userData = req.body;
      const user = await userService.createUser(userData);

      sendSuccess(res, user, "User created successfully", 201);
    } catch (error) {
      next(error);
    }
  }

  async getAllUsers(
    req: CustomRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const { isActive } = req.query;
      const filters: Record<string, boolean> = {};

      if (isActive !== undefined) {
        filters.isActive = isActive === "true";
      }

      const users = await userService.getAllUsers(filters);

      sendSuccess(res, users, "Users retrieved successfully", 200);
    } catch (error) {
      next(error);
    }
  }

  async getUserById(
    req: CustomRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const { id } = req.params;
      const user = await userService.getUserById(id as string);

      sendSuccess(res, user, "User retrieved successfully", 200);
    } catch (error) {
      next(error);
    }
  }

  async updateUser(
    req: CustomRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const user = await userService.updateUser(id as string, updateData);

      sendSuccess(res, user, "User updated successfully", 200);
    } catch (error) {
      next(error);
    }
  }

  async deleteUser(
    req: CustomRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const { id } = req.params;
      await userService.deleteUser(id as string);

      sendSuccess(res, null, "User deleted successfully", 200);
    } catch (error) {
      next(error);
    }
  }
}

// Export a singleton instance
export const userController = new UserController();
