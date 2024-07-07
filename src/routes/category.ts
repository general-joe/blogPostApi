import { Router } from "express";
const categoryRouter = Router();

import * as category from "../controllers/category";
import { validatePayload } from "../middlewares/validate-payload";
import authenticateJWT from "../utils/jsonwebtoken";

categoryRouter.post(
  "/create",
  authenticateJWT,
  validatePayload("category"),
  category.addCategory
);
categoryRouter.get("/", category.fetchAllCategories);
categoryRouter.get("/:id", category.fetchCategoryById);
categoryRouter.put(
  "/update/:id",
  validatePayload("category"),
  category.updateCategory
);
categoryRouter.delete("/:id", category.deletCat);

export default categoryRouter;
