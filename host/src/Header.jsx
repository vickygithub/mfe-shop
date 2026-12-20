import { Link, NavLink } from "react-router-dom";

// NavLink tells us if the link matches the current URL, so the active page is highlighted
const navClass = ({ isActive }) =>
    `rounded-md px-3 py-1.5 transition-colors ${
        isActive ? "bg-white/20 font-semibold" : "text-white/80 hover:bg-white/10 hover:text-white"
    }`;

const Header = () => {
    return (
        <header className="flex items-center justify-between bg-brand px-8 py-4 text-white">
            <Link to="/" className="text-2xl font-bold">ReactShop</Link>
            <nav className="flex gap-2">
                <NavLink to="/" end className={navClass}>Home</NavLink>
                <NavLink to="/products" className={navClass}>Products</NavLink>
                <NavLink to="/cart" className={navClass}>Cart</NavLink>
            </nav>
        </header>
    )
}
export default Header;
