import prisma from '../utils/prisma';
import * as bcrypt from '../utils/bcrypt';

interface UserData {
  id?: string;
  first_name: string;
  last_name: string;
  nickname?: string | null;
  email: string;
  password: string;
  description?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
  status: Status; // status is now required
}

enum Status {
  ACTIVE = 'ACTIVE',
  BLOCKED = 'BLOCKED',
  INACTIVE = 'INACTIVE',
  REMOVED = 'REMOVED',
}

export const createUser = async (userData: UserData): Promise<UserData> => {
  try {
    const hashedpsswd = await bcrypt.hash(userData.password);
    if (!hashedpsswd) {
      throw new Error('Password hashing failed');
    }
    console.log('hashed password: ', hashedpsswd);
    const newUser = await prisma.user.create({
      data: {
        ...userData,
        password: hashedpsswd,
        status: userData.status,
      },
    });
    console.log('New User Created:', newUser);
    return newUser as UserData;
  } catch (error) {
    console.error('Error creating user', error);
    throw error;
  }
};

export const getUserByEmail = async (email: string): Promise<UserData | null> => {
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    return user as UserData | null;
  } catch (error) {
    console.error('Error fetching user by email', error);
    throw error;
  }
};

export const getAllUsers = async (): Promise<UserData[]> => {
  try {
    const users = await prisma.user.findMany();
    console.log('Fetched Users:', users);
    return users as UserData[];
  } catch (error) {
    console.error('error fetching users');
    throw error;
  }
};

export const updateUser = async (userId: string, userData: Partial<UserData>): Promise<UserData> => {
  try {
    const updateUser = await prisma.user.update({
      where: { id: userId },
      data: { ...userData },
    });
    return updateUser as UserData;
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
};

export const deleteUser = async (userId: string): Promise<void> => {
  try {
    await prisma.user.delete({ where: { id: userId } });
  } catch (error) {
    console.error('error deleting user', error);
    throw error;
  }
};

export const getUserById = async (id: string): Promise<UserData | null> => {
  try {
    const user = await prisma.user.findUnique({ where: { id } });
    return user as UserData | null;
  } catch (error) {
    console.error('Error fetching user by ID', error);
    throw error;
  }
};
