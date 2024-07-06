import { Request, Response } from "express";
import * as categoryHelper from "../helpers/categoryHelper";
import { HttpStatus } from "../utils/http-status";
import { httpstatus } from "../utils/httpstatus";

export const addCategory = async (req: Request, res: Response) => {
  try {
    const categoryData = req.body;
    const newCategory = await categoryHelper.createCategory(categoryData);
    res.status(HttpStatus.CREATED).json(newCategory);
  } catch (error) {
    console.error("error creating category", error);
    res.status(httpstatus.INTERNAL_SERVER_ERROR).json({ message: "error creating category" });
  }
};

export const fetchAllCategories = async (req: Request, res: Response) => {
  try {
    const fecthCategories = await categoryHelper.getAllCategories();
    res.status(httpstatus.OK).json({ categories: fecthCategories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(httpstatus.INTERNAL_SERVER_ERROR).json({ error: "Error fetching categories" });
  }
};

export const fetchCategoryById = async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const category = await categoryHelper.getCategoryById(id);
    if (category) {
      res.status(httpstatus.OK).json(category);
    } else {
      res.status(httpstatus.NOT_FOUND).json({ message: "Category not found" });
    }
  } catch (error) {
    console.error("Error fetching category:", error);
    res.status(httpstatus.INTERNAL_SERVER_ERROR).json({ error: "Error fetching category" });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  const id = req.params.id;
  const categorydata = req.body;
  try {
    const updatedCategory = await categoryHelper.updateCategory(
      id,
      categorydata
    );
    res.status(httpstatus.OK).json(updatedCategory);
  } catch (error) {
    console.error("Error updating category:", error);
    res.status(httpstatus.INTERNAL_SERVER_ERROR).json({ error: "Error updating category" });
  }
};

export const deletCat = async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const deletedCategory = await categoryHelper.deleteCategory(id);
    res
      .status(httpstatus.OK)
      .json({ message: "Category deleted successfully", deletedCategory });
  } catch (error) {
    console.error("Error deleting category:", error);
    res.status(httpstatus.INTERNAL_SERVER_ERROR).json({ message: "Error deleting category" });
  }
};
