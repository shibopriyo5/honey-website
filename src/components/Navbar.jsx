import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 md:px-10 py-4">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        
        <h1 className="text-2xl font-bold text-yellow-600 text-center md:text-left">
          Marthandam Star Honey
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 font-medium text-gray-700">
          <Link to="/" className="hover:text-yellow-600">
            Home
          </Link>

          <Link to="/about" className="hover:text-yellow-600">
            About Us
          </Link>

          <Link to="/products" className="hover:text-yellow-600">
            Products
          </Link>

          <Link to="/services" className="hover:text-yellow-600">
            Bulk Orders
          </Link>

          <Link to="/contact" className="hover:text-yellow-600">
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;