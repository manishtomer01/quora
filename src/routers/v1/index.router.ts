import express from "express";
import userRouter from "./user.router";
import topicRouter from "./topic.router";

const v1Router = express.Router();

v1Router.use("/users", userRouter);
v1Router.use("/topics", topicRouter);

export default v1Router;
