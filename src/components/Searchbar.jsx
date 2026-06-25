import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";

const Searchbar = () => {
  const placeholders = [
    "Search for Electrician",
    "Search for Plumber",
    "Search for House Help",
    "Search for Cleaner",
    "Search for Driver",
    "Search for Doctors",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % placeholders.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-5 flex justify-center">
      <div className="relative w-[700px]">
        <Search
          size={22}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder={placeholders[index]}
          className="
            w-full
            h-16
            pl-14
            pr-5
            rounded-full
            border
            border-gray-200
            bg-white
            text-lg
            shadow-lg
            outline-none
            transition-all
            duration-300
            focus:border-blue-500
            focus:ring-4
            focus:ring-blue-100
            hover:shadow-xl
            placeholder:text-gray-400
          "
        />
      </div>
    </div>
  );
};

export default Searchbar;