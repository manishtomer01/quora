import express from "express";
import { createUserController, deleteUserController, getAllUsers, getUserById, updateUserController } from "../../controllers/user.controller";
import { validateRequestBody } from "../../validators";
import { userSchema } from "../../validators/user.validator";

const userRouter = express.Router();
userRouter.post("/", validateRequestBody(userSchema), createUserController);
userRouter.get("/:id", getUserById);
userRouter.get("/", getAllUsers);
userRouter.put("/:id", validateRequestBody(userSchema), updateUserController);
userRouter.delete("/:id", deleteUserController);

export default userRouter;
