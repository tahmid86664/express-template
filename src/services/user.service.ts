import { UserModel, User } from "@models/user.model";
import { Types } from "mongoose";
import { CustomError, MongoError } from "../types/error.types";

/**
 * User Service - Business logic and database operations
 */
export class UserService {
  async createUser(userData: Partial<User>): Promise<User> {
    try {
      const user = await UserModel.create(userData);
      return user.toJSON();
    } catch (error) {
      const mongoError = error as MongoError;
      if (mongoError.code === 11000) {
        const err = new Error("Email already exists") as CustomError;
        err.statusCode = 409;
        err.userMessage = "This email is already registered";
        err.functionName = "createUser";
        throw err;
      }
      throw error;
    }
  }

  async getAllUsers(filters: { isActive?: boolean } = {}): Promise<User[]> {
    const query: Record<string, unknown> = {};
    if (filters.isActive !== undefined) {
      query.isActive = filters.isActive;
    }

    const users = await UserModel.find(query).lean();
    return users;
  }

  async getUserById(userId: string): Promise<User | null> {
    if (!Types.ObjectId.isValid(userId)) {
      const error = new Error("Invalid user ID") as CustomError;
      error.statusCode = 400;
      error.userMessage = "The provided user ID is invalid";
      error.functionName = "getUserById";
      throw error;
    }

    const user = await UserModel.findById(userId).lean();

    if (!user) {
      const error = new Error("User not found") as CustomError;
      error.statusCode = 404;
      error.userMessage = "The requested user does not exist";
      error.functionName = "getUserById";
      throw error;
    }

    return user;
  }

  async updateUser(userId: string, updateData: Partial<User>): Promise<User> {
    if (!Types.ObjectId.isValid(userId)) {
      const error = new Error("Invalid user ID") as CustomError;
      error.statusCode = 400;
      error.userMessage = "The provided user ID is invalid";
      error.functionName = "updateUser";
      throw error;
    }

    const user = await UserModel.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true },
    ).lean();

    if (!user) {
      const error = new Error("User not found") as CustomError;
      error.statusCode = 404;
      error.userMessage = "The requested user does not exist";
      error.functionName = "updateUser";
      throw error;
    }

    return user;
  }

  async deleteUser(userId: string): Promise<void> {
    if (!Types.ObjectId.isValid(userId)) {
      const error = new Error("Invalid user ID") as CustomError;
      error.statusCode = 400;
      error.userMessage = "The provided user ID is invalid";
      error.functionName = "deleteUser";
      throw error;
    }

    const result = await UserModel.findByIdAndDelete(userId);

    if (!result) {
      const error = new Error("User not found") as CustomError;
      error.statusCode = 404;
      error.userMessage = "The requested user does not exist";
      error.functionName = "deleteUser";
      throw error;
    }
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const user = await UserModel.findOne({ email: email.toLowerCase() }).lean();
    return user;
  }
}

// Export a singleton instance
export const userService = new UserService();
