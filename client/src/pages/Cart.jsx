import { Link } from "react-router";
import { useCart } from "../context/CartContext";

const formatPrice = (price) => {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
    }).format(price);
};

const Cart = () => {
    const {
        cartItems,
        cartTotal,
        increaseQuantity,
        decreaseQuantity,
        updateQuantity,
        removeFromCart,
        clearCart,
    } = useCart();

    if (cartItems.length === 0) {
        return (
            <main className="page">
                <section className="page-card cart-empty">
                    <span className="eyebrow">Carrito</span>
                    <h1>Tu carrito está vacío</h1>
                    <p>
                        Agrega productos solidarios de la tienda para continuar con el
                        checkout demo.
                    </p>

                    <Link to="/tienda" className="btn btn--primary">
                        Ver productos
                    </Link>
                </section>
            </main>
        );
    }

    return (
        <main className="page">
            <section className="page-header">
                <span className="eyebrow">Carrito de compras</span>
                <h1>Productos seleccionados</h1>
                <p>
                    Revisa los productos agregados antes de continuar al checkout demo.
                </p>
            </section>

            <section className="cart-layout">
                <div className="cart-items">
                    {cartItems.map((item) => (
                        <article key={item.id} className="cart-item">
                            <Link to={`/tienda/${item.slug}`} className="cart-item__image">
                                {item.imageUrl ? (
                                    <img src={item.imageUrl} alt={item.name} />
                                ) : (
                                    <div className="cart-item__placeholder">
                                        {item.name.charAt(0)}
                                    </div>
                                )}
                            </Link>

                            <div className="cart-item__info">
                                <span>{item.category}</span>
                                <h3>{item.name}</h3>
                                <p>{formatPrice(item.price)} c/u</p>
                            </div>

                            <div className="quantity-control">
                                <button
                                    type="button"
                                    onClick={() => decreaseQuantity(item.id)}
                                >
                                    -
                                </button>

                                <input
                                    type="number"
                                    min="1"
                                    max={item.stock}
                                    value={item.quantity}
                                    onChange={(event) =>
                                        updateQuantity(item.id, event.target.value)
                                    }
                                />

                                <button
                                    type="button"
                                    onClick={() => increaseQuantity(item.id)}
                                >
                                    +
                                </button>
                            </div>

                            <strong className="cart-item__subtotal">
                                {formatPrice(item.price * item.quantity)}
                            </strong>

                            <button
                                type="button"
                                className="cart-item__remove"
                                onClick={() => removeFromCart(item.id)}
                            >
                                Eliminar
                            </button>
                        </article>
                    ))}
                </div>

                <aside className="cart-summary">
                    <span className="eyebrow">Resumen</span>

                    <div className="cart-summary__row">
                        <span>Productos</span>
                        <strong>{cartItems.length}</strong>
                    </div>

                    <div className="cart-summary__row">
                        <span>Total</span>
                        <strong>{formatPrice(cartTotal)}</strong>
                    </div>

                    <Link to="/checkout" className="btn btn--primary">
                        Continuar checkout
                    </Link>

                    <button type="button" className="btn btn--ghost" onClick={clearCart}>
                        Vaciar carrito
                    </button>
                </aside>
            </section>
        </main>
    );
};

export default Cart;