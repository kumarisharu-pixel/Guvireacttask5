import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
   
    <nav className="p-4 bg-blue-600 text-white flex justify-between">
      <Link to="/" className="text-xl font-bold ">Fake Store</Link>
      <Link to="/cart" className="text-lg">
        Cart ({cart.length})
      </Link>
    </nav>
 
  );
}
