import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { createUserService, deleteUserService, getAllUsersService, getUserByIdService, updateUserService } from "../services/user.service";

export async function createUserController(req: Request, res: Response, next: NextFunction) {
  const hotelResponse = await createUserService(req.body);
  res.status(StatusCodes.CREATED).json({
    message: "User created successfully",
    data: hotelResponse,
    success: true,
  });
}

export async function getUserById(req: Request, res: Response, next: NextFunction) {
  const hotelResponse = await getUserByIdService(Number(req.params.id));
  res.status(StatusCodes.OK).json({
    message: "User retrieved successfully",
    data: hotelResponse,
    success: true,
  });
}

export async function getAllUsers(req: Request, res: Response, next: NextFunction) {
  const hotelsResponse = await getAllUsersService();
  res.status(StatusCodes.OK).json({
    message: "Users retrieved successfully",
    data: hotelsResponse,
    success: true,
  });
}

export async function updateUserController(req: Request, res: Response, next: NextFunction) {
  const hotelResponse = await updateUserService(Number(req.params.id), req.body);
  res.status(StatusCodes.OK).json({
    message: "User updated successfully",
    data: hotelResponse,
    success: true,
  });
}

export async function deleteUserController(req: Request, res: Response, next: NextFunction) {
  const hotelResponse = await deleteUserService(Number(req.params.id));
  res.status(StatusCodes.OK).json({
    message: "User soft-deleted successfully",
    data: hotelResponse,
    success: true,
  });
}
