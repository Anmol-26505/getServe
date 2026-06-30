import React from "react";

const Info = () => {
  return (
    <div className="min-h-screen mt-10">
      <div className="flex justify-between">
        <div className="max-w-7xl mx-auto px-8 py-20">
          <h1 className="text-5xl font-bold text-center mb-16">
            Why Choose <span className="text-blue-600">getServe?</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            

            <div className="bg-white rounded-3xl shadow-md p-8 border border-gray-100 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
                ✔
              </div>

              <h2 className="text-2xl font-semibold mb-3">
                Verified Professionals
              </h2>

              <p className="text-gray-500 leading-7">
                Every expert is carefully verified to ensure quality,
                reliability, and complete peace of mind.
              </p>
            </div>


            <div className="bg-white rounded-3xl shadow-md p-8 border border-gray-100 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
              <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
                ⚡
              </div>

              <h2 className="text-2xl font-semibold mb-3">Fast Booking</h2>

              <p className="text-gray-500 leading-7">
                Book trusted professionals within minutes through a quick and
                seamless booking experience.
              </p>
            </div>

            

            <div className="bg-white rounded-3xl shadow-md p-8 border border-gray-100 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
                💰
              </div>

              <h2 className="text-2xl font-semibold mb-3">
                Transparent Pricing
              </h2>

              <p className="text-gray-500 leading-7">
                No hidden charges. Know the pricing before you confirm your
                booking.
              </p>
            </div>

            

            <div className="bg-white rounded-3xl shadow-md p-8 border border-gray-100 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
                🛡
              </div>

              <h2 className="text-2xl font-semibold mb-3">24×7 Support</h2>

              <p className="text-gray-500 leading-7">
                Our dedicated support team is always ready to help whenever you
                need assistance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Info;
