import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { cart, addToCart } = useContext(CartContext);

  const inCart = cart.some((item) => item.id === product.id);

  return (
    <div className="border p-4 rounded shadow hover:shadow-lg duration-300">
      <img src={product.image} alt="" className="h-40 mx-auto" />
      <h2 className="font-semibold mt-3">{product.title}</h2>
      <p className="text-gray-600">${product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className={`mt-3 w-full py-2 rounded 
          ${inCart ? "bg-red-500" : "bg-green-500"} text-white`}
      >
        {inCart ? "Remove From Cart" : "Add To Cart"}
      </button>
    </div>
  );
}
