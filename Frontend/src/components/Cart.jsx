import {
  useDeleteItemFromCartMutation,
  useGetCartQuery,
  useUpdateCartItemMutation,
} from "../app/ApiSlice";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import config from '../config'

export const Cart = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useGetCartQuery(id, { skip: !id });
  const [deleteItemFromCart] = useDeleteItemFromCartMutation();
  const [updateCartItem] = useUpdateCartItemMutation();

  if (!id) return <p className="text-center py-6">No cart id...</p>;
  if (isLoading) return <p className="text-center py-6">Loading cart...</p>;
  if (error) return <p className="text-center py-6 text-red-500">Failed to load cart</p>;

  const cart = data?.cartData || null;
  const items = cart?.items || [];

  // Handle empty cart
  if (!cart || items.length === 0) {
    return (
      <section className="w-full py-12 px-4 md:px-12 bg-gray-50 min-h-screen">
        <div className="w-full max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-[54px] font-poppins text-gray-800 mb-6">
            <span style={{ color: "#aa5fa4" }}>Your </span>Cart
          </h2>
          <p className="text-xl text-gray-700 mt-12">Your cart is empty 🛒</p>
        </div>
      </section>
    );
  }

  const handleRemove = async (sectionId, productId) => {
    try {
      await deleteItemFromCart({ userId: id, sectionId, productId }).unwrap();
      toast.success("Item removed successfully 🗑️");
    } catch (err) {
      toast.error("Failed to remove item ❌");
      console.error(err);
    }
  };

  const handleUpdateQuantity = async (sectionId, productId, newQty) => {
    if (newQty < 1) return;

    try {
      await updateCartItem({
        userId: id,
        sectionId,
        productId,
        quantity: newQty,
      }).unwrap();
      toast.success("Quantity updated ✅");
    } catch (err) {
      toast.error("Error updating quantity ❌");
      console.error(err);
    }
  };

  return (
    <section className="w-full py-12 px-4 md:px-12 bg-gray-50 min-h-screen">
      <div className="w-full max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-[54px] font-poppins text-gray-800 mb-8 text-center">
          <span style={{ color: "#aa5fa4" }}>Your </span>Cart
        </h2>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-[#aa5fa4] text-white text-[22px]">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Price</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Total</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i} className="border-b">
                  <td className="p-4 flex items-center gap-3">
                    {item.product?.image && (
                      <img
                        src={
                          item.product.image?.startsWith("/uploads")
                            ? `${config.API_URL}${item.product.image}`
                            : item.product.image
                        }
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                    )}
                    <span className="text-[16px]" style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                      {item.product?.name}
                    </span>
                  </td>
                  <td className="p-4 text-gray-700 text-[18px]" style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                    ₹{item.product?.price}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          handleUpdateQuantity(item.sectionId, item.productId, item.quantity - 1)
                        }
                        className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
                      >
                        ➖
                      </button>
                      <span className="text-lg font-medium">{item.quantity}</span>
                      <button
                        onClick={() =>
                          handleUpdateQuantity(item.sectionId, item.productId, item.quantity + 1)
                        }
                        className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
                      >
                        ➕
                      </button>
                    </div>
                  </td>
                  <td className="p-4 text-gray-700" style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}>
                    ₹{(item.product?.price || 0) * item.quantity}
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleRemove(item.sectionId, item.productId)}
                      className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-red-100 hover:bg-red-200"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col gap-2"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4 p-4">
                {item.product?.image && (
                  <img
                    src={
                      item.product.image?.startsWith("/uploads")
                        ? `${config.API_URL}${item.product.image}`
                        : item.product.image
                    }
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                )}
                <div className="flex flex-col justify-between flex-1">
                  <span className="text-lg font-semibold">{item.product?.name}</span>
                  <span className="text-gray-700 font-medium">₹{item.product?.price}</span>
                </div>
              </div>

              {/* Quantity and Action */}
              <div className="flex items-center justify-between px-4 pb-4 gap-4 border-t border-gray-200">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      handleUpdateQuantity(item.sectionId, item.productId, item.quantity - 1)
                    }
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 hover:cursor-pointer"
                  >
                    ➖
                  </button>
                  <span className="text-lg font-medium">{item.quantity}</span>
                  <button
                    onClick={() =>
                      handleUpdateQuantity(item.sectionId, item.productId, item.quantity + 1)
                    }
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 hover:cursor-pointer"
                  >
                    ➕
                  </button>
                </div>
                <span className="text-gray-700 font-semibold">
                  ₹{(item.product?.price || 0) * item.quantity}
                </span>
                <button
                  onClick={() => handleRemove(item.sectionId, item.productId)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-red-100 hover:bg-red-200 hover:cursor-pointer"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Total and Status */}
        <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <h3 className="text-xl font-semibold text-gray-800">
            Total Amount:{" "}
            <span style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif", fontWeight: "lighter" }}>
              ₹{cart.totalAmount}
            </span>
          </h3>
          <span
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              cart.status === "active"
                ? "bg-green-100 text-green-600"
                : "bg-blue-100 text-blue-600"
            }`}
          >
            Status: {cart.status}
          </span>
        </div>

        {/* Checkout Button */}
        <div className="mt-6 text-right">
          <button className="bg-[#aa5fa4] text-white px-6 py-2 rounded-lg shadow hover:bg-[#864981] transition hover:cursor-pointer">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </section>
  );
};
