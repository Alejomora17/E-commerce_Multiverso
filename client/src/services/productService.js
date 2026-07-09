import { api } from "./api";

export const getProducts = async ({ search = "", category = "" } = {}) => {
    const response = await api.get("/products", {
        params: {
            search: search || undefined,
            category: category || undefined,
        },
    });

    return response.data.products;
};

export const getProduct = async (idOrSlug) => {
    const response = await api.get(`/products/${idOrSlug}`);
    return response.data.product;
};

export const getCategories = async () => {
    const response = await api.get("/categories");
    return response.data.categories;
};