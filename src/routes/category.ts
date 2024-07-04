import { Router } from "express";
const categoryRouter = Router();

import * as category from "../controllers/category";

categoryRouter.post("/create", category.addCategory);
categoryRouter.get("/", category.fetchAllCategories);
categoryRouter.get("/:id", category.fetchCategoryById);
categoryRouter.put("/update/:id", category.updateCategory);
categoryRouter.delete("/:id", category.deletCat);

export default categoryRouter;
