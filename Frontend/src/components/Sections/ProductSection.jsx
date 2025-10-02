import { useNavigate } from "react-router-dom";
import { useGetProductsQuery, useAddToCartMutation } from "../../app/ApiSlice";
import {jwtDecode} from "jwt-decode";
import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { flyToCart } from "../../utils/flyToCart";
import config from "../../config";

export default function ProductSection() {
  const { data, isLoading: productsLoading, error } = useGetProductsQuery();
  const [addToCart] = useAddToCartMutation();
  const [loadingProductId, setLoadingProductId] = useState(null);
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);
  const productsPerPage = 4;
  const productRefs = useRef({}); // store refs by product ID

  if (productsLoading) return <p className="text-center py-6">Loading products...</p>;
  if (error) return <p className="text-center py-6 text-red-500">Failed to load products</p>;

  const sectionHeading = data?.productData[0]?.sectionHeading;
  const sectionSubheading = data?.productData[0]?.sectionSubheading;
  const products = data?.productData[0]?.products;
  const sectionId = data?.productData[0]?._id;

  const handleAddToCart = async (product) => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      toast.error("Please login first");
      navigate("/api/login");
      return;
    }

    const decoded = jwtDecode(token);
    const userId = decoded.id || decoded.userId || decoded._id;

    const cartEl = document.getElementById("cart-icon");
    const imgRef = productRefs.current[product._id];
    if (imgRef && cartEl) flyToCart(imgRef, cartEl);

    try {
      setLoadingProductId(product._id);
      await addToCart({
        userId,
        sectionId,
        productId: product._id,
        quantity: 1,
      }).unwrap();
      toast.success("Product added to cart!");
    } catch (err) {
      console.error(err);
      toast.error("Product not added");
    } finally {
      setLoadingProductId(null);
    }
  };

  const goToSlide = (index) => setCurrentIndex(index * productsPerPage);
  const visibleProducts = products?.slice(currentIndex, currentIndex + productsPerPage);
  const totalPages = Math.ceil(products?.length / productsPerPage);

  return (
    <section id="products" className="my-16 px-6 md:px-12">
      {/* Section Heading */}
      {sectionHeading && (
        <h2 className="text-[48px] md:text-[56px] font-bold mb-2 text-center">
          <span className="text-[#aa5fa4]">
            {sectionHeading.split(" ").slice(0, 1).join(" ")}
          </span>{" "}
          <span className="text-black">
            {sectionHeading.split(" ").slice(1).join(" ")}
          </span>
        </h2>
      )}
      {sectionSubheading && (
        <h3
          className="text-lg md:text-xl text-gray-700 mb-10 text-center"
          style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
        >
          {sectionSubheading}
        </h3>
      )}

      {/* Product Grid */}
      <div className="relative flex flex-col items-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-full">
          {visibleProducts?.map((product) => (
            <div
              key={product._id}
              className="bg-white shadow-lg overflow-hidden hover:shadow-2xl transition relative flex flex-col"
            >
              <div className="w-full h-64 overflow-hidden">
                <img
                  ref={(el) => (productRefs.current[product._id] = el)}
                  src={
                    product.image?.startsWith("/uploads")
                      ? `${config.API_URL}${product.image}`
                      : product.image
                  }
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col justify-between flex-1 text-center">
                <h4
                  className="text-[18px] font-semibold mb-2 truncate"
                  style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
                >
                  {product.name}
                </h4>
                <p
                  className="text-lg text-gray-800 mb-3 font-semibold"
                  style={{ fontFamily: "Roboto, Arial, Helvetica, sans-serif" }}
                >
                  ₹{product.price}
                </p>
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={loadingProductId === product._id}
                  className="bg-[#aa5fa4] text-white px-4 py-2 rounded-lg hover:bg-[#814c7d] transition"
                >
                  {loadingProductId === product._id ? "Adding..." : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex space-x-2 mt-6">
          {Array.from({ length: totalPages }).map((_, i) => (
            <span
              key={i}
              onClick={() => goToSlide(i)}
              className={`w-3 h-3 rounded-full cursor-pointer ${
                currentIndex / productsPerPage === i ? "bg-[#94c9d9]" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
