import { prisma } from "../config/prisma.js";
import { createSlug } from "../utils/slug.js";

export const getProducts = async (req, res) => {
    try {
        const { search, category, all } = req.query;

        const where = {};

        if (all !== "true") {
            where.active = true;
        }

        if (search) {
            where.OR = [
                {
                    name: {
                        contains: search,
                        mode: "insensitive",
                    },
                },
                {
                    description: {
                        contains: search,
                        mode: "insensitive",
                    },
                },
            ];
        }

        if (category) {
            where.category = {
                slug: category,
            };
        }

        const products = await prisma.product.findMany({
            where,
            orderBy: {
                createdAt: "desc",
            },
            include: {
                category: true,
            },
        });

        res.json({
            ok: true,
            products,
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al obtener los productos.",
            error: error.message,
        });
    }
};

export const getProductByIdOrSlug = async (req, res) => {
    try {
        const { idOrSlug } = req.params;

        const isNumericId = !Number.isNaN(Number(idOrSlug));

        const product = await prisma.product.findUnique({
            where: isNumericId
                ? { id: Number(idOrSlug) }
                : { slug: idOrSlug },
            include: {
                category: true,
            },
        });

        if (!product) {
            return res.status(404).json({
                ok: false,
                message: "Producto no encontrado.",
            });
        }

        res.json({
            ok: true,
            product,
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al obtener el producto.",
            error: error.message,
        });
    }
};

export const createProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            stock,
            imageUrl,
            categoryId,
        } = req.body;

        if (!name || !description || price === undefined) {
            return res.status(400).json({
                ok: false,
                message: "Nombre, descripción y precio son obligatorios.",
            });
        }

        const product = await prisma.product.create({
            data: {
                name,
                slug: createSlug(name),
                description,
                price: Number(price),
                stock: Number(stock) || 0,
                imageUrl: imageUrl || null,
                categoryId: categoryId ? Number(categoryId) : null,
            },
            include: {
                category: true,
            },
        });

        res.status(201).json({
            ok: true,
            message: "Producto creado correctamente.",
            product,
        });
    } catch (error) {
        if (error.code === "P2002") {
            return res.status(400).json({
                ok: false,
                message: "Ya existe un producto con ese nombre.",
            });
        }

        res.status(500).json({
            ok: false,
            message: "Error al crear el producto.",
            error: error.message,
        });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            description,
            price,
            stock,
            imageUrl,
            categoryId,
            active,
        } = req.body;

        const data = {};

        if (name !== undefined) {
            data.name = name;
            data.slug = createSlug(name);
        }

        if (description !== undefined) data.description = description;
        if (price !== undefined) data.price = Number(price);
        if (stock !== undefined) data.stock = Number(stock);
        if (imageUrl !== undefined) data.imageUrl = imageUrl;
        if (categoryId !== undefined) {
            data.categoryId = categoryId ? Number(categoryId) : null;
        }
        if (active !== undefined) data.active = Boolean(active);

        const product = await prisma.product.update({
            where: {
                id: Number(id),
            },
            data,
            include: {
                category: true,
            },
        });

        res.json({
            ok: true,
            message: "Producto actualizado correctamente.",
            product,
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al actualizar el producto.",
            error: error.message,
        });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await prisma.product.update({
            where: {
                id: Number(id),
            },
            data: {
                active: false,
            },
        });

        res.json({
            ok: true,
            message: "Producto desactivado correctamente.",
            product,
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al desactivar el producto.",
            error: error.message,
        });
    }
};