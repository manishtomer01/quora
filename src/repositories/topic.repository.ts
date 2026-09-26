import logger from "../config/logger.config";
import Topic from "../db/models/topics";
import { createTopicDTO } from "../dto/topic.dto";
import { NotFoundError } from "../utils/errors/app.error";

export async function createTopic(TopicData: createTopicDTO): Promise<Topic> {
  const topic = await Topic.create({
    UserID: TopicData.UserID,
    Name: TopicData.Name,
    Slug: TopicData.Slug,
  });
  logger.info(`Topic created with ID: ${topic.TopicID}`);
  return topic;
}

export async function getTopicById(id: number): Promise<Topic | null> {
  const topic = await Topic.findByPk(id);
  if (!topic) {
    logger.error(`Topic not found: ${id}`);
    throw new NotFoundError(`Topic with ID ${id} not found`);
  }
  logger.info(`Topic found: ${topic.TopicID}`);
  return topic;
}

export async function getAllTopics(): Promise<Topic[]> {
  const topics = await Topic.findAll({ where: { deletedAt: null } });
  if (!topics || topics.length === 0) {
    logger.error(`No topics found`);
    throw new NotFoundError(`No topics found`);
  }
  logger.info(`Retrieved ${topics.length} topics`);
  return topics;
}

export async function updateTopic(id: number, TopicData: Partial<createTopicDTO>): Promise<Topic> {
  const topic = await Topic.findByPk(id);
  if (!topic) {
    logger.error(`Topic not found: ${id}`);
    throw new NotFoundError(`Topic with ID ${id} not found`);
  }
  Object.assign(topic, TopicData);
  await topic.save();
  logger.info(`Topic updated with ID: ${topic.TopicID}`);
  return topic;
}

export async function deleteTopic(id: number): Promise<boolean> {
  const topic = await Topic.findByPk(id);
  if (!topic) {
    logger.error(`Topic not found: ${id}`);
    throw new NotFoundError(`Topic with ID ${id} not found`);
  }
  await topic.destroy();
  logger.info(`Topic deleted with ID: ${topic.TopicID}`);
  return true;
}
