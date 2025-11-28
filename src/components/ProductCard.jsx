import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { cart, addToCart } = useContext(CartContext);

  const inCart = cart.some((item) => item.id === product.id);

  return (
   <div className="border p-4 rounded shadow hover:shadow-lg duration-300 flex flex-col h-[380px]">
  <img
    src={product.image}
    alt=""
    className="h-40 mx-auto object-contain"
  />

  <h2 className="font-semibold mt-3 text-center text-sm">
    {product.title}
  </h2>

  <p className="text-gray-600 mt-2 text-center">${product.price}</p>

  {/* Push button down */}
  <div className="mt-auto">
    <button
      onClick={() => addToCart(product)}
      className={`w-full py-3 rounded ${
        inCart ? "bg-red-500" : "bg-green-500"
      } text-white`}
    >
      {inCart ? "Remove From Cart" : "Add To Cart"}
    </button>
  </div>
</div>
  )
}
