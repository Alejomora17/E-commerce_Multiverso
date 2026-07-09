import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { prisma } from "./config/prisma.js";

import categoryRoutes from "./routes/category.routes.js";
import productRoutes from "./routes/product.routes.js";
import orderRoutes from "./routes/order.routes.js";

dotenv.config();

const app = express();

app.use(
    cors());

app.use(express.json());

app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

app.get("/api/health", (req, res) => {
    res.json({
        ok: true,
        message: "API de Multiverso funcionando correctamente",
    });
});

app.get("/api/db-test", async (req, res) => {
    try {
        const productsCount = await prisma.product.count();

        res.json({
            ok: true,
            message: "Conexión con PostgreSQL y Prisma funcionando",
            productsCount,
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error conectando con la base de datos",
            error: error.message,
        });
    }
});

export default app;