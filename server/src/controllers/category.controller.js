import { prisma } from "../config/prisma.js";
import { createSlug } from "../utils/slug.js";

export const getCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany({
            orderBy: {
                createdAt: "desc",
            },
            include: {
                _count: {
                    select: {
                        products: true,
                    },
                },
            },
        });

        res.json({
            ok: true,
            categories,
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al obtener las categorías.",
            error: error.message,
        });
    }
};

export const createCategory = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name || name.trim() === "") {
            return res.status(400).json({
                ok: false,
                message: "El nombre de la categoría es obligatorio.",
            });
        }

        const slug = createSlug(name);

        const category = await prisma.category.create({
            data: {
                name,
                slug,
            },
        });

        res.status(201).json({
            ok: true,
            message: "Categoría creada correctamente.",
            category,
        });
    } catch (error) {
        if (error.code === "P2002") {
            return res.status(400).json({
                ok: false,
                message: "Ya existe una categoría con ese nombre.",
            });
        }

        res.status(500).json({
            ok: false,
            message: "Error al crear la categoría.",
            error: error.message,
        });
    }
};