import { NextFunction, Request, Response } from "express";
import * as categoryHelper from "../helpers/categoryHelper";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";
import HttpException from "../utils/http-error";

export const addCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const categoryData = req.body;
    const newCategory = await categoryHelper.createCategory(categoryData);
    res.status(HttpStatus.CREATED).json(newCategory);
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const fetchAllCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const fecthCategories = await categoryHelper.getAllCategories();
    res.status(HttpStatus.OK).json({ categories: fecthCategories });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const fetchCategoryById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const id = req.params.id;
  try {
    const category = await categoryHelper.getCategoryById(id);
    if (category) {
      res.status(HttpStatus.OK).json(category);
    } else {
      res.status(HttpStatus.NOT_FOUND).json({ message: "Category not found" });
    }
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const updateCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const id = req.params.id;
  const categorydata = req.body;
  try {
    const updatedCategory = await categoryHelper.updateCategory(
      id,
      categorydata
    );
    res.status(HttpStatus.OK).json(updatedCategory);
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const deletCat = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const id = req.params.id;
  try {
    const deletedCategory = await categoryHelper.deleteCategory(id);
    res
      .status(HttpStatus.OK)
      .json({ message: "Category deleted successfully", deletedCategory });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};
