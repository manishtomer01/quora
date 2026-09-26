import logger from "../config/logger.config";
import Topic from "../db/models/topics";
import User from "../db/models/users";
import { createUserDTO } from "../dto/user.dto";
import { NotFoundError } from "../utils/errors/app.error";

export async function createUser(UserData: createUserDTO): Promise<User> {
  const user = await User.create({
    UserName: UserData.UserName,
    EmailID: UserData.EmailID,
    Password: UserData.Password,
  });
  logger.info(`User created with ID: ${user.UserID}`);
  return user;
}

export async function getUserById(id: number): Promise<User | null> {
  const user = await User.findByPk(id, {
    include: [
      {
        model: Topic,
        as: "createdTopics", // Must match the alias set in User.associate
        required: false, // LEFT OUTER JOIN: returns user even if they haven't created any topics
        attributes: ["TopicID", "Name", "Slug", "createdAt"], // Optional: select only necessary fields
      },
    ],
  });
  if (!user) {
    logger.error(`User not found: ${id}`);
    throw new NotFoundError(`User with ID ${id} not found`);
  }
  logger.info(`User found: ${user.UserID}`);
  return user;
}

export async function getAllUsers(): Promise<User[]> {
  const users = await User.findAll({
    where: {
      deletedAt: null,
    },
    include: [
      {
        model: Topic,
        as: "createdTopics", // Must match the alias set in User.associate
        required: false, // LEFT OUTER JOIN: returns users even if they haven't created any topics
        attributes: ["TopicID", "Name", "Slug", "createdAt"], // Optional: select only necessary fields
      },
    ],
  });
  if (!users) {
    logger.error(`No users found`);
    throw new NotFoundError(`No users found`);
  }
  logger.info(`Retrieved ${users.length} users`);
  return users;
}

export async function updateUser(id: number, UserData: Partial<createUserDTO>): Promise<User> {
  const user = await User.findByPk(id);
  if (!user) {
    logger.error(`User not found: ${id}`);
    throw new NotFoundError(`User with ID ${id} not found`);
  }
  Object.assign(user, UserData);
  await user.save();
  logger.info(`User updated with ID: ${user.UserID}`);
  return user;
}

export async function deleteUser(id: number): Promise<boolean> {
  const user = await User.findByPk(id);
  if (!user) {
    logger.error(`User not found: ${id}`);
    throw new NotFoundError(`User with ID ${id} not found`);
  }
  await user.destroy();
  logger.info(`User deleted with ID: ${user.UserID}`);
  return true;
}
