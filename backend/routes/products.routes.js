import express from "express";
import { createProduct, getProducts, deleteProduct, getProductById } from "../controllers/products.controllers.js";

const router = express.Router();

router.post("/", createProduct);
router.get("/", getProducts);
router.get("/:productId", getProductById);
router.delete("/:productId", deleteProduct);

export default router;