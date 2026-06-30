import { motion } from "framer-motion";
import Bike from "../assets/Bike.svg";
import { TypeAnimation } from "react-type-animation";

export default function Animation() {
  return (
    
      <div className=" flex justify-between  ">
        <div className="w-1/2 h-1/2 overflow-hidden mt-5">
          <motion.img
            src={Bike}
            alt="Bike"
            className="w-[500px]"
            initial={{ x: "-40vw" }}
            animate={{
              x: ["-40vw", "110vw"],
              y: [0, -6, 0],
            }}
            transition={{
              x: {
                duration: 8,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop",
              },
              y: {
                duration: 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />{" "}
          <div>
            <button className="mt-5 ml-70 bg-black text-white border-b-black rounded-2xl p-3 font-semibold hover:scale-105 hover:shadow-xl transition-all duration-300">
              Explore
            </button>
          </div>
        </div>
        <div className="w-1/2 h-1/2 mt-25 ml-10 flex flex-col gap-10 ">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full font-medium w-fit shadow-sm">
            ⚡The Fastest Service Platform
          </div>
          <TypeAnimation
            sequence={[
              "From Drivers ",
              1500,

              "To Doctors ",
              1500,

              "From House Specialists",
              1500,

              "To Skin Specialists",
              1500,

              "From Electricians",
              1500,

              "To Plumbers",
              1500,
            ]}
            wrapper="span"
            speed={40}
            repeat={Infinity}
            className="text-5xl font-semibold text-transparent bg-clip-text bg-linear-to-r  from-blue-600 to-cyan-500"
          />
          <h1 className="text-6xl font-extrabold leading-tight text-gray-900">
            Everything You Need,
            <br />
            <span className=" bg-clip-text bg-linear-to-r text-gray-950">
              All in One Place
            </span>
          </h1>
        </div>
      </div>
      
    
  );
}
