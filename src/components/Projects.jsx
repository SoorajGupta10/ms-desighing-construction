import React, { useState } from "react";
import { motion } from "framer-motion";
import { projectsData } from "../assets/assets";

const Projects = () => {
  const [index, setIndex] = useState(0);
  const CARD_WIDTH = 320; // card width + gap

  const handleDragEnd = (event, info) => {
    if (info.offset.x < -100 && index < projectsData.length - 1) {
      setIndex(index + 1);
    } else if (info.offset.x > 100 && index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <div className="container mx-auto py-4  px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden"  id='Projects'>
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center"> Projects{" "} <span className="underline underline-offset-4 decoration-1 font-light"> Completed </span> </h1> <p className="text-gray-500 max-w-150 text-center mb-8 mx-auto"> We have successfully delivered high-quality residential and commercial projects with precision, trust, and timely execution.</p>

      {/* Slider */}
      <motion.div className="overflow-hidden">
        <motion.div
          className="flex gap-6 cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{
            left: -(projectsData.length - 1) * CARD_WIDTH,
            right: 0,
          }}
          onDragEnd={handleDragEnd}
          animate={{ x: -index * CARD_WIDTH }}
          transition={{ type: "spring", stiffness: 250, damping: 30 }}
        >
          {projectsData.map((item, i) => (
            <div
              key={i}
              className="min-w-[300px] bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <img
                src={item.image}
                // alt={item.title}
                className="w-full h-48 object-cover"
              />

              {/* <div className="p-4">
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="text-gray-500 text-sm">
                  {item.price} | {item.location}
                </p>
              </div> */}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Projects;
