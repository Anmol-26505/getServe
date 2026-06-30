import React from "react";

const ProviderCard = ({ provider }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col md:flex-row gap-6 items-center border border-gray-100">

      
      <div className="shrink-0">
        <img
          src={provider.image}
          alt={provider.name}
          className="w-28 h-28 rounded-full object-cover border-4 border-blue-500"
        />
      </div>

      
      <div className="flex-1 w-full">

       
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {provider.name}
            </h2>

            <p className="text-blue-600 font-medium capitalize">
              {provider.service}
            </p>
          </div>

          
        </div>

       
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-5 text-gray-600">

          <div>
            <p className="text-sm">⭐ Rating</p>
            <h4 className="font-semibold">{provider.rating}</h4>
          </div>

          <div>
            <p className="text-sm">💼 Experience</p>
            <h4 className="font-semibold">
              {provider.experience} Years
            </h4>
          </div>


          <div>
            <p className="text-sm">📍 City</p>
            <h4 className="font-semibold">{provider.city}</h4>
          </div>

          <div>
            <p className="text-sm">📞 Phone</p>
            <h4 className="font-semibold">{provider.phone}</h4>
          </div>

          <div>
            <p className="text-sm">💰 Price</p>
            <h4 className="font-semibold text-blue-600">
              ₹{provider.price}
            </h4>
          </div>

        </div>

       
        <div className="flex justify-end mt-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300">
            Book Now
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProviderCard;