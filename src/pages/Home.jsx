import { useContext, useEffect, useRef, useState } from "react";
import { CartContext } from "../context/CartContext";

const banners = [
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1600&auto=format&fit=crop",
];

const products = [
  {
    id: 101,
    name: "Men's Formal Blazer",
    mrp:7999,
    price: 4999,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 102,
    name: "Premium Men's Perfume",
    mrp:2999,
    price: 1999,
    rating: 3.1,
    image:
      "https://images.pexels.com/photos/16997534/pexels-photo-16997534.jpeg",
  },
  {
    id: 103,
    name: "On-Ear Wired Headphones",
    mrp:4599,
    price: 2999,
    rating: 3.5,
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 104,
    name: "Men's Black Cottton t-shirt",
    mrp:1999,
    price: 999,
    rating: 4.2,
    image:
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600&auto=format&fit=crop",
  },
   {
    id: 105,
    name: "Vitamin C Face Serum",
    mrp:2999,
    price: 1299,
    rating: 3.9,
    image:
      "https://images.pexels.com/photos/30836145/pexels-photo-30836145.jpeg",
  },
];


function Home({searchText}) {
  const { cartItems, addToCart } = useContext(CartContext);

  const [currentBanner, setCurrentBanner] = useState(0);
  const bannerRef = useRef(null);
  const bannerItemRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (bannerRef.current && bannerItemRef.current) {
      const width = bannerItemRef.current.offsetWidth;
      bannerRef.current.scrollTo({
        left: currentBanner * width,
        behavior: "smooth",
      });
    }
  }, [currentBanner]);

  const filteredProducts=products.filter((product) => 
     product.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="w-full overflow-visible">
 
      <div ref={bannerRef} className="w-full overflow-hidden">
        <div className="flex">
          {banners.map((img, index) => (
            <div
              key={index}
              ref={index === 0 ? bannerItemRef : null}
              className="min-w-full h-[220px] md:h-[380px]"
            >
              <img
                src={img}
                alt="Banner"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-3">
        {banners.map((_, index) => (
          <span
            key={index}
            className={`h-2 w-2 rounded-full transition-all ${
              currentBanner === index ? "bg-gray-500" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

   
      <div className="p-6 max-w-7xl mx-auto ">
        <h1 className="text-xl md:text-2xl font-bold mb-4">
          Welcome to Myshop
        </h1>
        <p className="text-lg font-semibold mb-4">Featured Products</p>

        <div className="flex gap-4 overflow-x-auto overflow-y-visible pb-8">
          {filteredProducts.map((product) => {
            const isInCart = cartItems.some(
              (item) => item.id === product.id
            );

            return (
              <div
                key={product.id}
                className="w-[220px] border rounded p-4 flex-shrink-0  bg-white relative transition-all duration-300 hover:shadow-xl hover:-translate-y-2 mt-2"
              >
            
                <div className="w-full h-48 bg-gray-100 rounded overflow-hidden mb-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition duration-300 hover:scale-105"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/300x300?text=Product";
                    }}
                  />
                </div>

                <p className="text-sm text-gray-500 leading-snug max-h-[2.6em] overflow-hidden ">{product.name}</p>

                 <div className="mt-1">
                  <p className="text-sm text-gray-400 line-through">₹{product.mrp}</p>
                  <p className="text-base font-semibold text-black">₹{product.price}</p>

                  <p className="text-sm text-green-600 font-medium"> {Math.round(((product.mrp - product.price) / product.mrp) *100 )}%OFF</p>

                 </div>

                <p className="text-yellow-500 text-sm mt-1">
                   {"★".repeat(Math.floor(product.rating))}
                   {"☆".repeat(5 - Math.floor(product.rating))}
                </p>

                
                <button
                  onClick={() => addToCart(product)}
                  disabled={isInCart}
                  className="mt-auto border px-3 py-2 rounded text-sm w-full transition hover:bg-black hover:text-white
                  disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isInCart ? "Added to Cart" : "Add to Cart"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Home;
