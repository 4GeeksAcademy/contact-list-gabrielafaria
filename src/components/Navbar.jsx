import { Link } from "react-router-dom";

export const Navbar = () => {
    return (
        <nav className="navbar cute-navbar">
            <div className="container">
                <Link to="/" className="cute-nav-title">
                    💖 Contact List 💖
                </Link>
            </div>
        </nav>
    );
};
