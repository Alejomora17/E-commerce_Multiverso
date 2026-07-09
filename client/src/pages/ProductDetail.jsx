import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useCart } from "../context/CartContext";
import { getProduct } from "../services/productService";

const formatPrice = (price) => {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
    }).format(price);
};

const ProductDetail = () => {
    const { idOrSlug } = useParams();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadProduct = async () => {
            try {
                setLoading(true);
                setError("");

                const productData = await getProduct(idOrSlug);
                setProduct(productData);
            } catch (err) {
                setError("No se pudo cargar el producto.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadProduct();
    }, [idOrSlug]);

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    if (loading) {
        return (
            <main className="page">
                <p className="state-message">Cargando producto...</p>
            </main>
        );
    }

    if (error || !product) {
        return (
            <main className="page">
                <p className="state-message state-message--error">
                    {error || "Producto no encontrado."}
                </p>

                <Link to="/tienda" className="btn btn--primary">
                    Volver a tienda
                </Link>
            </main>
        );
    }

    return (
        <main className="page">
            <section className="product-detail">
                <div className="product-detail__image">
                    {product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.name} />
                    ) : (
                        <div className="product-detail__placeholder">
                            {product.name.charAt(0)}
                        </div>
                    )}
                </div>

                <div className="product-detail__content">
                    <span className="eyebrow">
                        {product.category?.name || "Producto solidario"}
                    </span>

                    <h1>{product.name}</h1>

                    <p>{product.description}</p>

                    <strong className="product-detail__price">
                        {formatPrice(product.price)}
                    </strong>

                    <p className="product-detail__stock">
                        Stock disponible: {product.stock}
                    </p>

                    <div className="quantity-control quantity-control--detail">
                        <button
                            type="button"
                            onClick={() => setQuantity((current) => Math.max(current - 1, 1))}
                        >
                            -
                        </button>

                        <input
                            type="number"
                            min="1"
                            max={product.stock}
                            value={quantity}
                            onChange={(event) => {
                                const value = Number(event.target.value);
                                setQuantity(Math.min(Math.max(value, 1), product.stock));
                            }}
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setQuantity((current) => Math.min(current + 1, product.stock))
                            }
                        >
                            +
                        </button>
                    </div>

                    <div className="hero__actions">
                        <button
                            type="button"
                            className="btn btn--primary"
                            onClick={handleAddToCart}
                        >
                            Agregar al carrito
                        </button>

                        <Link to="/tienda" className="btn btn--ghost">
                            Volver a tienda
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ProductDetail;