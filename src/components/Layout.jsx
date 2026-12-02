import { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Layout({children=[]}) {
    const { count } = useCart();
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <>
            <header className="navbar">
                <Link to="/" className="brand">🍕 Freddy's Pizza</Link>
                <nav>
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/pizzas">Pizzas</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/cart" className={({ isActive }) => `cart-link ${isActive ? "active" : ""}`}>
                        Basket {count > 0 && <span className="badge">{count}</span>}
                    </NavLink>
                </nav>
            </header>
            <main className="container">
                {children}
            </main>
            <footer className="footer">© 2026 Freddy's Pizza · 12 Dough Street</footer>
        </>
    );
}
