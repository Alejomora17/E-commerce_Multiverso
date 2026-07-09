import { Router } from "express";
import {
    createOrder,
    getOrderById,
    getOrders,
    updateOrderStatus,
} from "../controllers/order.controller.js";

const router = Router();

router.get("/", getOrders);
router.get("/:id", getOrderById);
router.post("/", createOrder);
router.patch("/:id/status", updateOrderStatus);

export default router;