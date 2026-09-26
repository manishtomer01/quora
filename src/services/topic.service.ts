import Topic from "../db/models/topics";
import { createTopicDTO } from "../dto/topic.dto";
import { createTopic, deleteTopic, getAllTopics, getTopicById, updateTopic } from "../repositories/topic.repository";

export async function createTopicService(topicData: createTopicDTO): Promise<Topic> {
  const topic = await createTopic(topicData);
  return topic;
}

export async function getTopicByIdService(id: number): Promise<Topic | null> {
  const topic = await getTopicById(id);
  return topic;
}

export async function getAllTopicsService(): Promise<Topic[]> {
  const topics = await getAllTopics();
  return topics;
}

export async function updateTopicService(id: number, topicData: Partial<createTopicDTO>): Promise<Topic> {
  const topic = await updateTopic(id, topicData);
  return topic;
}

export async function deleteTopicService(id: number): Promise<boolean> {
  const response = await deleteTopic(id);
  return response;
}
