import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { createTopicService, deleteTopicService, getAllTopicsService, getTopicByIdService, updateTopicService } from "../services/topic.service";

export async function createTopicController(req: Request, res: Response, next: NextFunction) {
  const topicResponse = await createTopicService(req.body);
  res.status(StatusCodes.CREATED).json({
    message: "Topic created successfully",
    data: topicResponse,
    success: true,
  });
}

export async function getTopicById(req: Request, res: Response, next: NextFunction) {
  const topicResponse = await getTopicByIdService(Number(req.params.id));
  res.status(StatusCodes.OK).json({
    message: "Topic retrieved successfully",
    data: topicResponse,
    success: true,
  });
}

export async function getAllTopics(req: Request, res: Response, next: NextFunction) {
  const topicsResponse = await getAllTopicsService();
  res.status(StatusCodes.OK).json({
    message: "Topics retrieved successfully",
    data: topicsResponse,
    success: true,
  });
}

export async function updateTopicController(req: Request, res: Response, next: NextFunction) {
  const topicResponse = await updateTopicService(Number(req.params.id), req.body);
  res.status(StatusCodes.OK).json({
    message: "Topic updated successfully",
    data: topicResponse,
    success: true,
  });
}

export async function deleteTopicController(req: Request, res: Response, next: NextFunction) {
  const topicResponse = await deleteTopicService(Number(req.params.id));
  res.status(StatusCodes.OK).json({
    message: "Topic soft-deleted successfully",
    data: topicResponse,
    success: true,
  });
}
