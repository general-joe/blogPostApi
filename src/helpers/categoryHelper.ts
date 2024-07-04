import prisma from "../utils/prisma";

export interface CategoryData {
  id?: string;
  name: string;
  description?: string;
  del_flag?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export const createCategory = async (categorydata: CategoryData) => {
  try {
    return await prisma.category.create({ data: categorydata });
  } catch (error) {
    console.error("error creating category");
  }
};

export const getAllCategories = async () => {
  try {
    return await prisma.category.findMany();
  } catch (error) {
    console.error("error fetching users");
  }
};

export const getCategoryById = async (id: string) => {
  try {
    return await prisma.category.findUnique({ where: { id } });
  } catch (error) {
    console.error("error fetching category");
  }
};

export const deleteCategory = async (id: string) => {
  try {
    return await prisma.category.delete({ where: { id } });
  } catch (error) {
    console.error("error deleting category");
  }
};

export const UpdateCategory = async (
  id: string,
  categorydata: Partial<CategoryData>
) => {
  try {
    return await prisma.category.update({
      where: { id: id },
      data: categorydata,
    });
  } catch (error) {}
};
