import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getCategories, getProducts } from "../services/productService";

const Store = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadProducts = async (filters = {}) => {
        try {
            setLoading(true);
            setError("");

            const productsData = await getProducts(filters);
            setProducts(productsData);
        } catch (err) {
            setError("No se pudieron cargar los productos.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const loadCategories = async () => {
        try {
            const categoriesData = await getCategories();
            setCategories(categoriesData);
        } catch (err) {
            console.error("Error cargando categorías:", err);
        }
    };

    useEffect(() => {
        loadProducts();
        loadCategories();
    }, []);

    const handleSubmit = (event) => {
        event.preventDefault();

        loadProducts({
            search,
            category,
        });
    };

    const handleClear = () => {
        setSearch("");
        setCategory("");
        loadProducts();
    };

    return (
        <main className="page">
            <section className="page-header">
                <span className="eyebrow">Tienda solidaria</span>
                <h1>Productos Multiverso</h1>
                <p>
                    Cada producto representa una forma de apoyar los programas sociales de
                    la fundación.
                </p>
            </section>

            <form className="filters" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Buscar producto..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

                <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                >
                    <option value="">Todas las categorías</option>

                    {categories.map((item) => (
                        <option key={item.id} value={item.slug}>
                            {item.name}
                        </option>
                    ))}
                </select>

                <button type="submit" className="btn btn--primary">
                    Filtrar
                </button>

                <button type="button" className="btn btn--ghost" onClick={handleClear}>
                    Limpiar
                </button>
            </form>

            {loading && <p className="state-message">Cargando productos...</p>}

            {error && <p className="state-message state-message--error">{error}</p>}

            {!loading && !error && products.length === 0 && (
                <p className="state-message">No hay productos para mostrar.</p>
            )}

            {!loading && !error && products.length > 0 && (
                <section className="products-grid">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </section>
            )}
        </main>
    );
};

export default Store;