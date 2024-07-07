import { error } from "console";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import prisma from "../utils/prisma";
import { ErrorResponse } from "../utils/types";
import {
  CategoryRequestDto,
  CategorySchema,
} from "../validators/categorySchema";

export interface CategoryData {
  id?: string;
  name: string;
  description?: string;
  del_flag?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export const createCategory = async (categorydata: CategoryRequestDto) => {
  const validateCategory = CategorySchema.safeParse(categorydata);
  if (!validateCategory.success) {
    throw new HttpException(HttpStatus.NOT_FOUND, "Category not Found.");
  }

  const { name, description } = categorydata;
  if (!name) {
    throw new HttpException(
      HttpStatus.BAD_REQUEST,
      "Category Name must be Provided"
    );
  }
  const categoryExist = await prisma.category.findFirst({
    where: { name },
  });
  console.log(categoryExist);
  if (categoryExist) {
    throw new HttpException(HttpStatus.BAD_REQUEST, "Category Already Exist");
  }

  try {
    return await prisma.category.create({ data: { ...categorydata } });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(err.status || HttpStatus.BAD_REQUEST, err.message);
  }
};

export const getAllCategories = async () => {
  try {
    return await prisma.category.findMany({ include: { posts: true } });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(err.status || HttpStatus.BAD_REQUEST, err.message);
  }
};

export const getCategoryById = async (id: string) => {
  try {
    return await prisma.category.findUnique({
      where: { id },
      include: { posts: true },
    });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(err.status || HttpStatus.BAD_REQUEST, err.message);
  }
};

export const deleteCategory = async (id: string) => {
  try {
    return await prisma.category.delete({ where: { id } });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(err.status || HttpStatus.BAD_REQUEST, err.message);
  }
};

export const updateCategory = async (
  id: string,
  categorydata: Partial<CategoryData>
) => {
  try {
    return await prisma.category.update({
      where: { id: id },
      data: categorydata,
    });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(err.status || HttpStatus.BAD_REQUEST, err.message);
  }
};
