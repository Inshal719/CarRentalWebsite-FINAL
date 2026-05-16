import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

function Profile() {

    return (

        <>

            <Navbar />

            <main className="min-h-screen bg-slate-100">

                {/* HERO SECTION */}
                <section className="bg-slate-900 py-16 px-6">

                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

                        <img
                            src="/images/img7.jpg"
                            alt="Profile"
                            className="w-44 h-44 rounded-full object-cover border-4 border-white shadow-2xl"
                        />

                        <div>

                            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">
                                Muhammad Ali
                            </h1>

                            <p className="text-slate-300 text-lg mb-6">
                                Premium Member • DriveNow Customer
                            </p>

                            <div className="flex flex-wrap gap-4">

                                <button className="bg-white text-black font-semibold px-6 py-3 rounded-xl hover:bg-slate-200 transition duration-300">
                                    Edit Profile
                                </button>

                                <button className="border border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-white hover:text-black transition duration-300">
                                    Logout
                                </button>

                            </div>

                        </div>

                    </div>

                </section>

                {/* PROFILE CONTENT */}
                <section className="max-w-6xl mx-auto px-6 py-14">

                    <div className="grid lg:grid-cols-3 gap-8">

                        {/* LEFT SIDE */}
                        <div className="lg:col-span-1 space-y-6">

                            {/* PERSONAL INFO */}
                            <div className="bg-white rounded-2xl shadow-lg p-6">

                                <h2 className="text-2xl font-bold mb-6 text-gray-900">
                                    Personal Information
                                </h2>

                                <div className="space-y-5">

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Full Name
                                        </p>

                                        <h3 className="font-semibold text-lg text-gray-900">
                                            Muhammad Ali
                                        </h3>

                                    </div>

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Email Address
                                        </p>

                                        <h3 className="font-semibold text-lg text-gray-900">
                                            ali@gmail.com
                                        </h3>

                                    </div>

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Phone Number
                                        </p>

                                        <h3 className="font-semibold text-lg text-gray-900">
                                            +92 300 1234567
                                        </h3>

                                    </div>

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            Location
                                        </p>

                                        <h3 className="font-semibold text-lg text-gray-900">
                                            Lahore, Pakistan
                                        </h3>

                                    </div>

                                </div>

                            </div>

                            {/* MEMBERSHIP */}
                            <div className="bg-black rounded-2xl shadow-lg p-6 text-white">

                                <h2 className="text-2xl font-bold mb-4">
                                    Membership Status
                                </h2>

                                <div className="bg-yellow-400 text-black inline-block px-4 py-2 rounded-full font-bold mb-4">
                                    GOLD MEMBER
                                </div>

                                <p className="text-slate-300">
                                    Enjoy priority bookings, discounts,
                                    and exclusive premium vehicle access.
                                </p>

                            </div>

                        </div>

                        {/* RIGHT SIDE */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* RENTAL STATS */}
                            <div className="grid md:grid-cols-3 gap-6">

                                <div className="bg-white rounded-2xl shadow-lg p-6">

                                    <p className="text-slate-500 mb-2">
                                        Cars Rented
                                    </p>

                                    <h2 className="text-4xl font-extrabold text-blue-600">
                                        14
                                    </h2>

                                </div>

                                <div className="bg-white rounded-2xl shadow-lg p-6">

                                    <p className="text-slate-500 mb-2">
                                        Total Spending
                                    </p>

                                    <h2 className="text-4xl font-extrabold text-green-600">
                                        Rs.245k
                                    </h2>

                                </div>

                                <div className="bg-white rounded-2xl shadow-lg p-6">

                                    <p className="text-slate-500 mb-2">
                                        Active Rentals
                                    </p>

                                    <h2 className="text-4xl font-extrabold text-red-600">
                                        2
                                    </h2>

                                </div>

                            </div>

                            {/* RECENT BOOKINGS */}
                            <div className="bg-white rounded-2xl shadow-lg p-6">

                                <div className="flex items-center justify-between mb-6">

                                    <h2 className="text-2xl font-bold text-gray-900">
                                        Recent Bookings
                                    </h2>

                                    <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-slate-800 transition">
                                        View All
                                    </button>

                                </div>

                                <div className="space-y-5">

                                    {/* BOOKING 1 */}
                                    <div className="border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                                        <div>

                                            <h3 className="text-xl font-bold text-gray-900">
                                                Mercedes G-Wagon
                                            </h3>

                                            <p className="text-slate-500">
                                                SUV • Automatic • 5 Seats
                                            </p>

                                        </div>

                                        <div>

                                            <p className="text-green-600 font-bold text-xl">
                                                Rs. 15,000/day
                                            </p>

                                        </div>

                                        <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold text-sm">
                                            Completed
                                        </div>

                                    </div>

                                    {/* BOOKING 2 */}
                                    <div className="border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                                        <div>

                                            <h3 className="text-xl font-bold text-gray-900">
                                                Black Mustang GT
                                            </h3>

                                            <p className="text-slate-500">
                                                Sports • Automatic • 4 Seats
                                            </p>

                                        </div>

                                        <div>

                                            <p className="text-green-600 font-bold text-xl">
                                                Rs. 9,500/day
                                            </p>

                                        </div>

                                        <div className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold text-sm">
                                            Active
                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

            </main>

            <Footer />

        </>

    );

}

export default Profile;