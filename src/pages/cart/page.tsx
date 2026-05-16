import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

function Cart() {
  const cartItems = [
    {
      id: 1,
      name: "Lamborghini Aventador S",
      price: 45000,
      days: 3,
      image: "/images/img9.jpg",
      type: "Super Sports",
      seats: 2,
    },
    {
      id: 2,
      name: "Porsche 911 GT2 RS",
      price: 35000,
      days: 2,
      image: "/images/img8.jpg",
      type: "Sports",
      seats: 4,
    },
    {
      id: 3,
      name: "Mercedes G-Wagon",
      price: 15000,
      days: 5,
      image: "/images/img3.jpg",
      type: "SUV",
      seats: 5,
    },
    {
      id: 4,
      name: "BMW M4 Coupe",
      price: 75000,
      days: 4,
      image: "/images/img4.jpg",
      type: "Sports",
      seats: 4,
    },
    {
      id: 5,
      name: "Infiniti QX50",
      price: 50000,
      days: 3,
      image: "/images/img7.jpg",
      type: "Sports",
      seats: 4,
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.days, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-100">
        {/* HERO SECTION */}
        <section className="bg-slate-900 py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Your Cart
            </h1>
            <p className="text-slate-300 text-lg">
              Review and confirm your rental selections
            </p>
          </div>
        </section>

        {/* CART CONTENT */}
        <section className="max-w-6xl mx-auto px-6 py-14">
          {cartItems.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
              <p className="text-slate-500 mb-8">Browse our collection and add some cars!</p>
              <button className="bg-black text-white px-8 py-3 rounded-xl hover:bg-slate-800 transition">
                Browse Cars
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* CART ITEMS */}
              <div className="lg:col-span-2 space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden"
                  >
                    <div className="flex flex-col md:flex-row">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full md:w-48 h-48 object-cover"
                      />
                      <div className="p-6 flex-1">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                              {item.name}
                            </h3>
                            <p className="text-slate-500 mb-2">
                              {item.type} • {item.seats} Seats
                            </p>
                            <p className="text-green-600 font-bold">
                              Rs. {item.price.toLocaleString()}/day
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-slate-500 mb-2">Duration: {item.days} days</p>
                            <p className="text-2xl font-bold text-gray-900">
                              Rs. {(item.price * item.days).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-3 mt-4 pt-4 border-t border-slate-200">
                          <button className="text-red-600 hover:text-red-700 font-semibold">
                            Remove
                          </button>
                          <button className="text-blue-600 hover:text-blue-700 font-semibold">
                            Edit Dates
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ORDER SUMMARY */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <p className="text-slate-500">Subtotal</p>
                      <p className="font-semibold text-gray-900">
                        Rs. {subtotal.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-slate-500">Tax (10%)</p>
                      <p className="font-semibold text-gray-900">
                        Rs. {tax.toLocaleString()}
                      </p>
                    </div>
                    <div className="border-t border-slate-200 pt-3">
                      <div className="flex justify-between">
                        <p className="text-xl font-bold text-gray-900">Total</p>
                        <p className="text-2xl font-bold text-green-600">
                          Rs. {total.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition mb-3">
                    Proceed to Checkout
                  </button>
                  
                  <button className="w-full border border-slate-300 py-3 rounded-xl font-semibold hover:bg-slate-50 transition text-gray-900">
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Cart;