import { prisma } from "../config/prisma.js";

export const getOrders = async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            orderBy: {
                createdAt: "desc",
            },
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
            },
        });

        res.json({
            ok: true,
            orders,
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al obtener los pedidos.",
            error: error.message,
        });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;

        const order = await prisma.order.findUnique({
            where: {
                id: Number(id),
            },
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
            },
        });

        if (!order) {
            return res.status(404).json({
                ok: false,
                message: "Pedido no encontrado.",
            });
        }

        res.json({
            ok: true,
            order,
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al obtener el pedido.",
            error: error.message,
        });
    }
};

export const createOrder = async (req, res) => {
    try {
        const {
            customerName,
            customerEmail,
            customerPhone,
            customerAddress,
            notes,
            items,
        } = req.body;

        if (!customerName || !customerEmail) {
            return res.status(400).json({
                ok: false,
                message: "Nombre y correo son obligatorios.",
            });
        }

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                ok: false,
                message: "El pedido debe tener al menos un producto.",
            });
        }

        const groupedItems = Object.values(
            items.reduce((acc, item) => {
                const productId = Number(item.productId);
                const quantity = Number(item.quantity);

                if (!productId || !quantity || quantity < 1) {
                    return acc;
                }

                if (!acc[productId]) {
                    acc[productId] = {
                        productId,
                        quantity: 0,
                    };
                }

                acc[productId].quantity += quantity;

                return acc;
            }, {})
        );

        if (groupedItems.length === 0) {
            return res.status(400).json({
                ok: false,
                message: "Los productos enviados no son válidos.",
            });
        }

        const order = await prisma.$transaction(async (tx) => {
            const productIds = groupedItems.map((item) => item.productId);

            const products = await tx.product.findMany({
                where: {
                    id: {
                        in: productIds,
                    },
                    active: true,
                },
            });

            if (products.length !== groupedItems.length) {
                throw new Error("PRODUCT_NOT_FOUND");
            }

            const productMap = new Map(
                products.map((product) => [product.id, product])
            );

            for (const item of groupedItems) {
                const product = productMap.get(item.productId);

                if (product.stock < item.quantity) {
                    throw new Error(`STOCK_ERROR:${product.name}`);
                }
            }

            const total = groupedItems.reduce((sum, item) => {
                const product = productMap.get(item.productId);
                return sum + product.price * item.quantity;
            }, 0);

            const createdOrder = await tx.order.create({
                data: {
                    customerName,
                    customerEmail,
                    customerPhone: customerPhone || null,
                    customerAddress: customerAddress || null,
                    notes: notes || null,
                    total,
                    items: {
                        create: groupedItems.map((item) => {
                            const product = productMap.get(item.productId);

                            return {
                                productId: item.productId,
                                quantity: item.quantity,
                                price: product.price,
                            };
                        }),
                    },
                },
                include: {
                    items: {
                        include: {
                            product: true,
                        },
                    },
                },
            });

            for (const item of groupedItems) {
                await tx.product.update({
                    where: {
                        id: item.productId,
                    },
                    data: {
                        stock: {
                            decrement: item.quantity,
                        },
                    },
                });
            }

            return createdOrder;
        });

        res.status(201).json({
            ok: true,
            message: "Pedido demo registrado correctamente.",
            order,
        });
    } catch (error) {
        if (error.message === "PRODUCT_NOT_FOUND") {
            return res.status(400).json({
                ok: false,
                message: "Uno o más productos no existen o no están activos.",
            });
        }

        if (error.message.startsWith("STOCK_ERROR:")) {
            const productName = error.message.replace("STOCK_ERROR:", "");

            return res.status(400).json({
                ok: false,
                message: `No hay stock suficiente para el producto: ${productName}.`,
            });
        }

        res.status(500).json({
            ok: false,
            message: "Error al crear el pedido.",
            error: error.message,
        });
    }
};

export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = ["PENDING", "CONFIRMED", "CANCELLED"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                ok: false,
                message: "Estado de pedido no válido.",
            });
        }

        const order = await prisma.order.update({
            where: {
                id: Number(id),
            },
            data: {
                status,
            },
        });

        res.json({
            ok: true,
            message: "Estado del pedido actualizado.",
            order,
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al actualizar el estado del pedido.",
            error: error.message,
        });
    }
};