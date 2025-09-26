import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [key, setKey] = useState(0);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/products`);
        const data = await response.json();
        setProducts(data.products);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
        setIsLoading(false);
        setError("Failed to fetch products, please try again later");
      }
    };

    fetchProducts();
  }, [key]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <span className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <p className="text-red-500 bg-red-500/10 p-4 rounded-md font-medium">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-shield-alert-icon lucide-shield-alert inline-block mr-2"
          >
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="M12 8v4" />
            <path d="M12 16h.01" />
          </svg>
          Failed to fetch products, please try again later
        </p>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-16 bg-stone-50" dir="rtl">
      <div className="max-w-7xl flex flex-col gap-2 items-center justify-center mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl text-right">
          منتجات مميزة
        </h2>
        <p className="text-base text-stone-600 max-w-2xl mx-auto text-right mb-10">
          اكتشف مجموعتنا المختارة بعناية من أحدث المنتجات التقنية
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {products.map((item) => (
            <ProductCard item={item} key={item.id} />
          ))}
        </div>
      </div>
    </div>
  );
}

const ProductCard = ({ item }) => {
  return (
    <div
      key={item.id}
      className="relative group overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md hover:border-stone-300"
    >
      <img
        src={item.image[0]}
        alt={item.name}
        className="aspect-square object-cover object-center transition-transform duration-300 group-hover:scale-105 group-hover:shadow-md"
      />
      <div className="p-4 space-y-3 pb-5">
        <h3 className="text-black font-extrabold leading-tight text-right">
          {item.name}
        </h3>
        <p className="text-stone-600 text-sm leading-relaxed line-clamp-2 text-right">
          {item.description}
        </p>

        <div className="flex items-center justify-between space-x-reverse">
          <div className="flex items-center space-x-reverse space-x-4">
            <p className="text-black text-xl font-bold leading-tight text-right">
              {" "}
              {item.price} درهم
            </p>
            <p className="text-stone-500 text-sm font-medium leading-tight text-right line-through">
              {" "}
              {item.originalPrice} درهم
            </p>
          </div>
          <Link to={`/products/${item._id}`}>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-black text-white shadow hover:bg-black/90 h-10 px-6 py-2">
              التفاصيل
              <svg
                className="mr-3 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                ></path>
              </svg>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Products;
