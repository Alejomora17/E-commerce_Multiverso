import { Link } from "react-router";
import { useCart } from "../context/CartContext";

const formatPrice = (price) => {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
    }).format(price);
};

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart(product);
    };

    return (
        <article className="product-card">
            <Link to={`/tienda/${product.slug}`} className="product-card__image">
                {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} />
                ) : (
                    <div className="product-card__placeholder">
                        {product.name.charAt(0)}
                    </div>
                )}
            </Link>

            <div className="product-card__body">
                <span className="product-card__category">
                    {product.category?.name || "Sin categoría"}
                </span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="product-card__footer">
                    <strong>{formatPrice(product.price)}</strong>

                    <button type="button" onClick={handleAddToCart}>
                        Agregar
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ProductCard;