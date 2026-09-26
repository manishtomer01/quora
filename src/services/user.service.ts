import User from "../db/models/users";
import { createUserDTO } from "../dto/user.dto";
import { createUser, deleteUser, getAllUsers, getUserById, updateUser } from "../repositories/user.repository";

export async function createUserService(hotelData: createUserDTO): Promise<User> {
  const hotel = await createUser(hotelData);
  return hotel;
}

export async function getUserByIdService(id: number): Promise<User | null> {
  const hotel = await getUserById(id);
  return hotel;
}

export async function getAllUsersService(): Promise<User[]> {
  const hotels = await getAllUsers();
  return hotels;
}

export async function updateUserService(id: number, hotelData: Partial<createUserDTO>): Promise<User> {
  const hotel = await updateUser(id, hotelData);
  return hotel;
}

export async function deleteUserService(id: number): Promise<boolean> {
  const response = await deleteUser(id);
  return response;
}
