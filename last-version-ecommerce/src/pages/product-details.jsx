import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
const ProductDetails = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/products/${productId}`
        );
        const data = await response.json();
        setProduct(data.product);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
        setIsLoading(false);
        setError("Failed to fetch product, please try again later");
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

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
            {error}
          </svg>
        </p>
      </div>
    );
  }

  const getBadgeStyle = (badge) => {
    const styles = {
      "الأكثر مبيعاً": "red",
      جديد: "green",
      "عرض محدود": "orange",
      مميز: "purple",
      للمحترفين: "blue",
      "توصية الخبراء": "yellow",
    };
    return styles[badge] || "stone";
  };

  return (
    <>
      <nav className="bg-white shadow-sm border-b border-stone-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button className="flex items-center gap-2 text-stone-600 hover:text-black transition-colors">
              <span className="font-bold text-xl text-black">تيك ستور</span>
              <div className="h-8 w-8 bg-stone-100 rounded-sm flex items-center justify-center">
                <span className="text-black font-bold text-sm">⚡</span>
              </div>
            </button>
            <Link to="/">
              <button className="flex items-center text-stone-600 hover:text-black transition-colors">
                العودة للصفحة الرئيسية
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            </Link>
          </div>
        </div>
      </nav>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile: Images first, Desktop: Content first */}
        <div className="space-y-4 order-2 lg:order-1">
          <div className="flex items-center justify-end">
            <span
              className={`text-sm sm:text-md font-medium px-3 py-2 sm:px-4 shadow-sm rounded-full border text-${getBadgeStyle(
                product.badge
              )}-500 border-${getBadgeStyle(
                product.badge
              )}-500 bg-${getBadgeStyle(product.badge)}-200`}
            >
              {product.badge}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black text-right">
            {product.name}
          </h1>
          <div className="flex flex-wrap gap-3 sm:gap-5 items-center justify-end">
            {product.discount && (
              <span className="bg-red-500 text-white text-xs sm:text-sm font-bold px-2 py-1 rounded">
                {product.discount}% وفر
              </span>
            )}
            {product.originalPrice && (
              <span
                className="text-lg sm:text-xl text-stone-500 line-through font-[500]"
                dir="rtl"
              >
                {product.originalPrice} درهم
              </span>
            )}
            <span className="text-2xl sm:text-3xl font-[700] text-black" dir="rtl">
              {product.price} درهم
            </span>
          </div>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed text-right">
            {product.fullDescription}
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <button className="w-full sm:w-[60px] p-3 flex items-center justify-center bg-green-500 text-white rounded-xl text-lg font-medium hover:bg-green-600 transition-colors shadow-lg hover:shadow-xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="w-6 h-6 sm:w-9 sm:h-9 text-white"
              >
                <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
                <path d="M8 12h.01" />
                <path d="M12 12h.01" />
                <path d="M16 12h.01" />
              </svg>
              <span className="sm:hidden mr-2">تواصل معنا</span>
            </button>
            <button className="w-full bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-medium hover:bg-stone-800 transition-colors shadow-lg hover:shadow-xl">
              اطلب الآن
            </button>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-black text-right">
              المميزات الرئيسية
            </h3>
            <ul className="flex flex-col items-end gap-2">
              {product.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center space-x-reverse space-x-3"
                  dir="rtl"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-sm sm:text-base text-stone-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-black text-right">
              المواصفات التقنية
            </h3>
            <div className="bg-white rounded-lg border border-stone-200 p-3 sm:p-4">
              <dl className="space-y-2 sm:space-y-3">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between py-2 border-b border-stone-100 last:border-b-0"
                  >
                    <dd className="text-stone-600 text-sm sm:text-base">{value}</dd>
                    <dt className="font-semibold text-black text-sm sm:text-base">{key}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
        
        {/* Mobile: Images second, Desktop: Images second */}
        <div className="space-y-4 order-1 lg:order-2">
          <img
            src={product.image[selectedImage]}
            alt={product.name}
            className="w-full h-[300px] sm:h-[400px] lg:h-[600px] rounded-xl sm:rounded-2xl object-cover shadow-lg"
          />
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {product.image.map((image, index) => (
              <button
                key={index}
                onClick={() => {
                  setSelectedImage(index);
                }}
                className={`ring-1 ring-stone-200 rounded-lg ${
                  selectedImage === index ? "ring-2 ring-black" : ""
                }`}
              >
                <img
                  src={image}
                  alt={product.name}
                  className="w-full h-[80px] sm:h-[120px] lg:h-[180px] rounded-lg object-cover shadow-xl"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      <Form productId={productId} />
    </>
  );
};

const Form = ({ productId }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const handleFormSubmit = async (e) => {
    try {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries());
      console.log({
        ...data,
        product_id: productId,
      });
      const response = await fetch(`${process.env.REACT_APP_API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...data, product_id: productId }),
      });
      if (response.ok) {
        setIsSuccess(true);
        setOrderId(response.orderId);
      } else {
      }
    } catch (error) {
      console.log(error);
      alert("فشل إرسال الطلب, يرجى المحاولة مرة أخرى");
    }
  };

  return (
    <div className="w-full">
      {!isSuccess ? (
        <div className="bg-white shadow-lg border border-stone-200 rounded-lg max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 mb-6 sm:mb-10">
          <h1 className="text-xl sm:text-2xl font-bold text-black text-center">
            اطلب منتجك الآن
          </h1>
          <p className="text-stone-600 text-center mb-6 sm:mb-8 text-sm sm:text-base">
            املأ البيانات التالية وسنتواصل معك لإتمام الطلب
          </p>
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="fullName"
                dir="rtl"
                className="block text-right text-sm sm:text-md font-semibold text-black"
              >
                الاسم الكامل *{" "}
              </label>
              <input
                required
                name="full_name"
                placeholder="أدخل اسمك الكامل"
                type="text"
                dir="rtl"
                id="fullName"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-colors text-sm sm:text-base"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="email"
                dir="rtl"
                className="block text-right text-sm sm:text-md font-semibold text-black"
              >
                البريد الإلكتروني *{" "}
              </label>
              <input
                required
                name="email"
                type="email"
                placeholder="example@email.com"
                dir="rtl"
                id="email"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-colors text-sm sm:text-base"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="phone"
                dir="rtl"
                className="block text-right text-sm sm:text-md font-semibold text-black"
              >
                رقم الهاتف *{" "}
              </label>
              <input
                required
                name="phone"
                placeholder="+212 XX XXX XXXX"
                type="tel"
                dir="rtl"
                id="phone"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-colors text-sm sm:text-base"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="city"
                dir="rtl"
                className="block text-right text-sm sm:text-md font-semibold text-black"
              >
                المدينة *{" "}
              </label>
              <select
                required
                name="city"
                dir="rtl"
                id="city"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-colors text-sm sm:text-base"
              >
                <option value="">اختر المدينة</option>
                <option value="الدار البيضاء">الدار البيضاء</option>
                <option value="الرباط">الرباط</option>
                <option value="مراكش">مراكش</option>
                <option value="فاس">فاس</option>
                <option value="طنجة">طنجة</option>
                <option value="أكادير">أكادير</option>
                <option value="مكناس">مكناس</option>
              </select>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="location"
                dir="rtl"
                className="block text-right text-sm sm:text-md font-semibold text-black"
              >
                العنوان *{" "}
              </label>
              <textarea
                required
                placeholder="أدخل عنوانك الكامل للتوصيل"
                dir="rtl"
                name="address"
                id="location"
                rows="3"
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-colors text-sm sm:text-base resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-medium hover:bg-stone-800 transition-colors shadow-lg hover:shadow-xl"
            >
              اطلب الآن
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white min-h-[40vh] sm:min-h-[50vh] shadow-lg border border-stone-200 rounded-lg max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 mb-6 sm:mb-10 flex flex-col items-center justify-center space-y-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-8 h-8 sm:w-10 sm:h-10 text-green-500"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
           <h1 className="text-lg sm:text-2xl font-bold text-black text-center">
             تم إرسال طلبك بنجاح! سنتواصل معك قريباً
           </h1>
           <p className="text-stone-600 text-center text-sm sm:text-base px-2">
             شكراً لك على طلب هذا المنتج. نقدر اختيارك لنا وسنعمل على معالجة طلبك
             في أقرب وقت ممكن
           </p>
           <img
             src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${orderId}`}
             alt="QR Code"
             className="w-20 h-20 sm:w-30 sm:h-30"
           />
           <button
             onClick={() => setIsSuccess(false)}
             className="w-full max-w-sm bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-sm sm:text-lg font-medium hover:bg-stone-800 transition-colors shadow-lg hover:shadow-xl"
           >
             طلب منتج آخر
           </button>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
