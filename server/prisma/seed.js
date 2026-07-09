import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const createSlug = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ñ/g, "n")
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
};

const categories = [
    {
        name: "Ropa",
    },
    {
        name: "Accesorios",
    },
    {
        name: "Hogar",
    },
    {
        name: "Productos solidarios",
    },
];

const products = [
    {
        name: "Camiseta Multiverso",
        description:
            "Camiseta solidaria inspirada en la identidad visual de la Fundación Multiverso.",
        price: 70000,
        stock: 12,
        categoryName: "Ropa",
    },
    {
        name: "Polo Solidaria",
        description:
            "Polo cómoda y moderna para apoyar los programas sociales de la fundación.",
        price: 90000,
        stock: 8,
        categoryName: "Ropa",
    },
    {
        name: "Tote Bag Multiverso",
        description:
            "Bolsa ecológica reutilizable con diseño institucional de Multiverso.",
        price: 45000,
        stock: 20,
        categoryName: "Accesorios",
    },
    {
        name: "Gorra Bordada",
        description:
            "Gorra casual con bordado inspirado en la marca Multiverso.",
        price: 55000,
        stock: 15,
        categoryName: "Accesorios",
    },
    {
        name: "Mug Solidario",
        description:
            "Mug para uso diario. Cada compra aporta al fortalecimiento de la fundación.",
        price: 35000,
        stock: 25,
        categoryName: "Hogar",
    },
    {
        name: "Libreta Creativa",
        description:
            "Libreta para notas, ideas y proyectos. Producto solidario de apoyo institucional.",
        price: 30000,
        stock: 18,
        categoryName: "Productos solidarios",
    },
    {
        name: "Pulsera Multiverso",
        description:
            "Pulsera simbólica de apoyo a cuidadores, familias y comunidades vulnerables.",
        price: 15000,
        stock: 40,
        categoryName: "Accesorios",
    },
    {
        name: "Kit de Apoyo Multiverso",
        description:
            "Kit solidario compuesto por productos representativos de la fundación.",
        price: 120000,
        stock: 6,
        categoryName: "Productos solidarios",
    },
];

const main = async () => {
    console.log("Iniciando seed de Multiverso Store...");

    for (const category of categories) {
        const slug = createSlug(category.name);

        await prisma.category.upsert({
            where: {
                slug,
            },
            update: {
                name: category.name,
            },
            create: {
                name: category.name,
                slug,
            },
        });
    }

    console.log("Categorías creadas o actualizadas.");

    for (const product of products) {
        const productSlug = createSlug(product.name);
        const categorySlug = createSlug(product.categoryName);

        await prisma.product.upsert({
            where: {
                slug: productSlug,
            },
            update: {
                name: product.name,
                description: product.description,
                price: product.price,
                stock: product.stock,
                active: true,
                imageUrl: null,
                category: {
                    connect: {
                        slug: categorySlug,
                    },
                },
            },
            create: {
                name: product.name,
                slug: productSlug,
                description: product.description,
                price: product.price,
                stock: product.stock,
                active: true,
                imageUrl: null,
                category: {
                    connect: {
                        slug: categorySlug,
                    },
                },
            },
        });
    }

    console.log("Productos creados o actualizados.");
    console.log("Seed finalizado correctamente.");
};

main()
    .catch((error) => {
        console.error("Error ejecutando el seed:", error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });