import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

function About() {
  const teamMembers = [
    {
      name: "John Anderson",
      role: "CEO & Founder",
      image: "/images/img7.jpg",
      bio: "20+ years in luxury automotive industry",
      social: "linkedin"
    },
    {
      name: "Sarah Williams",
      role: "Operations Manager",
      image: "/images/img5.jpg",
      bio: "Ensuring smooth fleet operations",
      social: "twitter"
    },
    {
      name: "Michael Chen",
      role: "Fleet Director",
      image: "/images/img9.jpg",
      bio: "Managing 500+ premium vehicles",
      social: "linkedin"
    },
    {
      name: "Emily Rodriguez",
      role: "Customer Experience Lead",
      image: "/images/img7.jpg",
      bio: "Dedicated to customer satisfaction",
      social: "instagram"
    }
  ];

  const fleetHighlights = [
    {
      name: "Lamborghini Aventador S",
      image: "/images/img9.jpg",
      specs: "V12 • 730 HP • 0-100 in 2.9s",
      price: "Rs. 45,000/day"
    },
    {
      name: "Porsche 911 GT2 RS",
      image: "/images/img9.jpg",
      specs: "Flat-6 • 700 HP • Track Ready",
      price: "Rs. 35,000/day"
    },
    {
      name: "Infiniti QX50",
      image: "/images/img7.jpg",
      specs: "SUV • 268 HP • Luxury Interior",
      price: "Rs. 12,000/day"
    },
    {
      name: "Audi A1",
      image: "/images/img5.jpg",
      specs: "Compact • 150 HP • City Ready",
      price: "Rs. 8,000/day"
    }
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-100 dark:bg-gray-950">
        
        {/* HERO SECTION */}
        <section className="bg-gradient-to-r from-slate-900 to-slate-800 py-20 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
              About DriveNow
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Pakistan's premier luxury car rental service, bringing you the finest vehicles with exceptional service
            </p>
          </div>
        </section>

        {/* OUR STORY */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Our Story
              </h2>
              <div className="w-20 h-1 bg-red-600 mb-6"></div>
              <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                Founded in 2020, DriveNow has revolutionized the car rental industry in Pakistan. 
                What started as a small fleet of 20 luxury vehicles has now grown into one of the 
                country's most trusted premium car rental services.
              </p>
              <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                Our mission is simple: provide unforgettable driving experiences through our 
                meticulously maintained fleet of luxury and performance vehicles, backed by 
                exceptional customer service.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Today, we serve over 10,000 satisfied customers with a fleet of 500+ premium 
                vehicles, maintaining a 4.9-star rating across all platforms.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/images/img9.jpg" 
                alt="Luxury Fleet" 
                className="rounded-2xl shadow-lg h-48 w-full object-cover"
              />
              <img 
                src="/images/img7.jpg" 
                alt="Customer Service" 
                className="rounded-2xl shadow-lg h-48 w-full object-cover mt-8"
              />
              <img 
                src="/images/img5.jpg" 
                alt="Premium Cars" 
                className="rounded-2xl shadow-lg h-48 w-full object-cover"
              />
              <img 
                src="/images/img9.jpg" 
                alt="Driving Experience" 
                className="rounded-2xl shadow-lg h-48 w-full object-cover mt-8"
              />
            </div>
          </div>
        </section>

        {/* FLEET HIGHLIGHTS */}
        <section className="bg-white dark:bg-gray-900 py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Our Premium Fleet
              </h2>
              <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                Experience the finest vehicles in our collection
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {fleetHighlights.map((car, index) => (
                <div 
                  key={index}
                  className="bg-slate-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                      {car.name}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                      {car.specs}
                    </p>
                    <p className="text-red-600 font-bold text-lg">
                      {car.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OUR VALUES */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              What makes DriveNow different
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">🚗</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Quality First</h3>
              <p className="text-slate-500 dark:text-slate-400">
                Every vehicle is meticulously maintained and inspected before each rental
              </p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Customer Focus</h3>
              <p className="text-slate-500 dark:text-slate-400">
                24/7 support and hassle-free booking experience
              </p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
              <div className="text-5xl mb-4">💎</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Transparency</h3>
              <p className="text-slate-500 dark:text-slate-400">
                No hidden fees, clear pricing, and honest communication
              </p>
            </div>
          </div>
        </section>

        {/* MEET THE TEAM */}
        <section className="bg-slate-50 dark:bg-gray-900 py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Meet Our Leadership
              </h2>
              <p className="text-slate-600 dark:text-slate-300">
                The passionate team behind DriveNow's success
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member, index) => (
                <div 
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mt-6 object-cover border-4 border-red-600"
                  />
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-red-600 font-semibold text-sm mb-2">
                      {member.role}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
              <div className="text-3xl font-bold text-red-600 mb-2">500+</div>
              <p className="text-slate-600 dark:text-slate-300">Luxury Vehicles</p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
              <div className="text-3xl font-bold text-red-600 mb-2">10,000+</div>
              <p className="text-slate-600 dark:text-slate-300">Happy Customers</p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
              <div className="text-3xl font-bold text-red-600 mb-2">4.9</div>
              <p className="text-slate-600 dark:text-slate-300">Customer Rating</p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
              <div className="text-3xl font-bold text-red-600 mb-2">24/7</div>
              <p className="text-slate-600 dark:text-slate-300">Customer Support</p>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="bg-gradient-to-r from-red-600 to-red-800 py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Drive Your Dream?
            </h2>
            <p className="text-white text-lg mb-8 opacity-90">
              Experience luxury and performance with DriveNow
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link 
                to="/services" 
                className="bg-white text-red-600 px-8 py-3 rounded-xl font-semibold hover:bg-slate-100 transition"
              >
                Browse Our Fleet
              </Link>
              <Link 
                to="/contact" 
                className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-red-600 transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}

export default About;