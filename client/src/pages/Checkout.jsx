import { useState } from "react";
import { Link } from "react-router";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/orderService";

const formatPrice = (price) => {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
    }).format(price);
};

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();

    const [formData, setFormData] = useState({
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        customerAddress: "",
        notes: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [createdOrder, setCreatedOrder] = useState(null);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setLoading(true);
            setError("");

            const orderData = {
                ...formData,
                items: cartItems.map((item) => ({
                    productId: item.id,
                    quantity: item.quantity,
                })),
            };

            const order = await createOrder(orderData);

            setCreatedOrder(order);
            clearCart();
        } catch (err) {
            const message =
                err.response?.data?.message ||
                "No se pudo registrar el pedido demo. Intenta nuevamente.";

            setError(message);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (createdOrder) {
        return (
            <main className="page">
                <section className="order-success">
                    <span className="eyebrow">Pedido registrado</span>

                    <h1>¡Gracias por apoyar a Multiverso!</h1>

                    <p>
                        Tu pedido demo fue registrado correctamente en la base de datos.
                    </p>

                    <div className="order-success__box">
                        <div>
                            <span>Número de pedido</span>
                            <strong>#{createdOrder.id}</strong>
                        </div>

                        <div>
                            <span>Estado</span>
                            <strong>{createdOrder.status}</strong>
                        </div>

                        <div>
                            <span>Total</span>
                            <strong>{formatPrice(createdOrder.total)}</strong>
                        </div>
                    </div>

                    <p className="demo-note">
                        Esta es una versión demo para portafolio. En una versión real, este
                        paso se conectaría con una pasarela de pagos.
                    </p>

                    <div className="hero__actions">
                        <Link to="/tienda" className="btn btn--primary">
                            Volver a tienda
                        </Link>

                        <Link to="/" className="btn btn--ghost">
                            Ir al inicio
                        </Link>
                    </div>
                </section>
            </main>
        );
    }

    if (cartItems.length === 0) {
        return (
            <main className="page">
                <section className="page-card">
                    <span className="eyebrow">Checkout demo</span>
                    <h1>No tienes productos en el carrito</h1>
                    <p>
                        Agrega productos solidarios antes de continuar con el checkout.
                    </p>

                    <Link to="/tienda" className="btn btn--primary">
                        Ver tienda
                    </Link>
                </section>
            </main>
        );
    }

    return (
        <main className="page">
            <section className="page-header">
                <span className="eyebrow">Checkout demo</span>
                <h1>Finalizar pedido</h1>
                <p>
                    Completa tus datos para registrar el pedido en modo demo. No se
                    realizará ningún pago real.
                </p>
            </section>

            <section className="checkout-layout">
                <form className="checkout-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="customerName">Nombre completo</label>
                        <input
                            id="customerName"
                            name="customerName"
                            type="text"
                            value={formData.customerName}
                            onChange={handleChange}
                            placeholder="Ej: Juan Morales"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="customerEmail">Correo electrónico</label>
                        <input
                            id="customerEmail"
                            name="customerEmail"
                            type="email"
                            value={formData.customerEmail}
                            onChange={handleChange}
                            placeholder="Ej: correo@email.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="customerPhone">Teléfono</label>
                        <input
                            id="customerPhone"
                            name="customerPhone"
                            type="text"
                            value={formData.customerPhone}
                            onChange={handleChange}
                            placeholder="Ej: 3001234567"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="customerAddress">Dirección o ciudad</label>
                        <input
                            id="customerAddress"
                            name="customerAddress"
                            type="text"
                            value={formData.customerAddress}
                            onChange={handleChange}
                            placeholder="Ej: Chía, Cundinamarca"
                        />
                    </div>

                    <div className="form-group form-group--full">
                        <label htmlFor="notes">Notas adicionales</label>
                        <textarea
                            id="notes"
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Mensaje opcional para la fundación"
                            rows="5"
                        />
                    </div>

                    {error && (
                        <p className="state-message state-message--error">{error}</p>
                    )}

                    <button type="submit" className="btn btn--primary" disabled={loading}>
                        {loading ? "Registrando pedido..." : "Registrar pedido demo"}
                    </button>
                </form>

                <aside className="checkout-summary">
                    <span className="eyebrow">Resumen del pedido</span>

                    <div className="checkout-summary__items">
                        {cartItems.map((item) => (
                            <div key={item.id} className="checkout-summary__item">
                                <div>
                                    <strong>{item.name}</strong>
                                    <span>
                                        {item.quantity} x {formatPrice(item.price)}
                                    </span>
                                </div>

                                <strong>{formatPrice(item.price * item.quantity)}</strong>
                            </div>
                        ))}
                    </div>

                    <div className="checkout-summary__total">
                        <span>Total</span>
                        <strong>{formatPrice(cartTotal)}</strong>
                    </div>

                    <p className="demo-note">
                        Este checkout no procesa pagos reales. Solo registra el pedido en
                        PostgreSQL para demostrar la funcionalidad fullstack.
                    </p>
                </aside>
            </section>
        </main>
    );
};

export default Checkout;