import React from "react";
import { useParams } from "react-router-dom";
import useProviders from "../Hooks/useProvider";
import ProviderCard from "./ProvidersCard";

const ServiceDetails = () => {

  
  const providers = useProviders();


  const { service } = useParams();

  
  const filteredProviders = providers.filter(
    (provider) => provider.service === service
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

     
      <div className="mb-10">
        <h1 className="text-4xl font-bold capitalize text-gray-800">
          {service} Services
        </h1>

        <p className="text-gray-500 mt-2">
          {filteredProviders.length} Professionals Available
        </p>
      </div>

      
      <div className="grid gap-6">

        {filteredProviders.length > 0 ? (

          filteredProviders.map((provider) => (

            <ProviderCard
              key={provider.id}
              provider={provider}
            />

          ))

        ) : (

          <div className="text-center py-20">

            <h2 className="text-2xl font-semibold text-gray-700">
              No Providers Found
            </h2>

            <p className="text-gray-500 mt-3">
              Please check again later.
            </p>

          </div>

        )}

      </div>

    </div>
  );
};

export default ServiceDetails;