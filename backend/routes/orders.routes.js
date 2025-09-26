import express from "express";
import {
  createOrder,
  getOrders,
  deleteOrder,
} from "../controllers/orders.controllers.js";
import { verifyToken } from "../middlewares/verifyToken.js";

const router = express.Router();

router.get("/test-secure", verifyToken, (req, res) => {
    const { id, username } = req.user;
    res.json({ message: "Welcome to heaven " + username + " with id " + id });
});

router.post("/", createOrder);
router.get("/", getOrders);
router.delete("/:orderId", deleteOrder);

export default router;