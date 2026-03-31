import { Link, useLocation } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    📚 AmazonTwo Books
                </Link>
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto gap-2">
                        <li className="nav-item">
                            <Link 
                                className={`btn ${location.pathname === "/" || location.pathname === "/projects" ? "btn-primary" : "btn-outline-primary"}`}
                                to="/"
                            >
                                🛒 Store
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link 
                                className={`btn ${location.pathname === "/adminbooks" ? "btn-warning" : "btn-outline-warning"}`}
                                to="/adminbooks"
                            >
                                ⚙️ Admin Dashboard
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
