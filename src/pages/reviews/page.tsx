import { useState } from 'react';
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

function Reviews() {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      name: "Muhammad Ali",
      rating: 5,
      comment: "Amazing experience! The Lamborghini was pristine and the service was top-notch.",
      date: "2024-03-15",
      car: "Lamborghini Aventador S",
    },
    {
      id: 2,
      name: "Sarah Khan",
      rating: 5,
      comment: "Rented the Mercedes G-Wagon for a family trip. Excellent condition and very comfortable.",
      date: "2024-03-10",
      car: "Mercedes G-Wagon",
    },
    {
      id: 3,
      name: "Ahmed Raza",
      rating: 4,
      comment: "Good experience overall. The Porsche was amazing but pickup took a bit longer.",
      date: "2024-03-05",
      car: "Porsche 911 GT2 RS",
    },
  ]);

  const [newReview, setNewReview] = useState({
    name: "",
    rating: 5,
    comment: "",
    car: "",
  });

  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const review = {
      id: reviews.length + 1,
      ...newReview,
      date: new Date().toISOString().split("T")[0],
    };
    setReviews([review, ...reviews]);
    setNewReview({ name: "", rating: 5, comment: "", car: "" });
    setShowForm(false);
  };

  const renderStars = (rating: number) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-100">
        {/* HERO SECTION */}
        <section className="bg-slate-900 py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Customer Reviews
            </h1>
            <p className="text-slate-300 text-lg">
              What our customers say about their DriveNow experience
            </p>
          </div>
        </section>

        {/* REVIEWS CONTENT */}
        <section className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* LEFT SIDE - STATS */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <div className="text-yellow-400 text-6xl mb-3">★★★★★</div>
                <h2 className="text-4xl font-bold text-gray-900">4.8</h2>
                <p className="text-slate-500 mt-2">Average Rating</p>
                <p className="text-slate-500">Based on 128 reviews</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Rating Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-yellow-400">★★★★★</span>
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="w-[85%] h-full bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-slate-500">85%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-yellow-400">★★★★☆</span>
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="w-[10%] h-full bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-slate-500">10%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-yellow-400">★★★☆☆</span>
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="w-[3%] h-full bg-yellow-500 rounded-full"></div>
                    </div>
                    <span className="text-slate-500">3%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-yellow-400">★★☆☆☆</span>
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="w-[1%] h-full bg-red-500 rounded-full"></div>
                    </div>
                    <span className="text-slate-500">1%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - REVIEWS */}
            <div className="lg:col-span-2 space-y-6">
              {/* WRITE REVIEW BUTTON */}
              <div className="flex justify-end">
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-slate-800 transition"
                >
                  {showForm ? "Cancel" : "Write a Review"}
                </button>
              </div>

              {/* REVIEW FORM */}
              {showForm && (
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Share Your Experience</h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block font-semibold mb-2 text-gray-900">Your Name</label>
                      <input
                        type="text"
                        required
                        value={newReview.name}
                        onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-black"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold mb-2 text-gray-900">Car Rented</label>
                      <select
                        required
                        value={newReview.car}
                        onChange={(e) => setNewReview({ ...newReview, car: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-black"
                      >
                        <option value="">Select a car</option>
                        <option>Lamborghini Aventador S</option>
                        <option>Porsche 911 GT2 RS</option>
                        <option>Mercedes G-Wagon</option>
                        <option>Black Mustang GT</option>
                        <option>BMW M4 Coupe</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold mb-2 text-gray-900">Rating</label>
                      <select
                        value={newReview.rating}
                        onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300"
                      >
                        <option value={5}>★★★★★ (5 - Excellent)</option>
                        <option value={4}>★★★★☆ (4 - Very Good)</option>
                        <option value={3}>★★★☆☆ (3 - Good)</option>
                        <option value={2}>★★☆☆☆ (2 - Fair)</option>
                        <option value={1}>★☆☆☆☆ (1 - Poor)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-semibold mb-2 text-gray-900">Your Review</label>
                      <textarea
                        required
                        rows={4}
                        value={newReview.comment}
                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-black"
                      />
                    </div>
                    <button type="submit" className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition">
                      Submit Review
                    </button>
                  </form>
                </div>
              )}

              {/* REVIEWS LIST */}
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{review.name}</h3>
                      <p className="text-slate-500 text-sm">{review.car}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-yellow-400 text-xl">
                        {renderStars(review.rating)}
                      </div>
                      <p className="text-slate-500 text-sm">{review.date}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Reviews;