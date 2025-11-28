import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, removeItem } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = total * 0.1;
  const finalPrice = total - discount;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="border p-4 rounded mb-4 flex justify-between items-center"
          >
            <div>
              <h2 className="font-semibold">{item.title}</h2>
              <p>${item.price} × {item.qty}</p>
              <p className="font-bold mt-1">Total: ${item.price * item.qty}</p>

              <div className="flex gap-2 mt-2">
                <button onClick={() => decreaseQty(item.id)} className="px-2 py-1 bg-gray-300">-</button>
                <button onClick={() => increaseQty(item.id)} className="px-2 py-1 bg-gray-300">+</button>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className="mt-3 text-red-500"
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <div className="mt-6 p-4 border rounded shadow">
          <p className="text-xl">Subtotal: ${total.toFixed(2)}</p>
          <p className="text-xl">Discount (10%): -${discount.toFixed(2)}</p>
          <p className="text-2xl font-bold mt-2">Final Price: ${finalPrice.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}
