import express from "express";
import { createTopicController, deleteTopicController, getAllTopics, getTopicById, updateTopicController } from "../../controllers/topic.controller";
import { validateRequestBody } from "../../validators";
import { topicSchema } from "../../validators/topic.validator";

const topicRouter = express.Router();
topicRouter.post("/", validateRequestBody(topicSchema), createTopicController);
topicRouter.get("/:id", getTopicById);
topicRouter.get("/", getAllTopics);
topicRouter.put("/:id", validateRequestBody(topicSchema), updateTopicController);
topicRouter.delete("/:id", deleteTopicController);

export default topicRouter;
