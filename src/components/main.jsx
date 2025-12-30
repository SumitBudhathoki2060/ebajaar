import React from "react";

const Home = () => {
  return (
    <div className="hero pb-3">
      <div className="relative mx-3">
        {/* Background image */}
        <img
          className="w-full h-[500px] object-cover"
          src="https://www.monsterinsights.com/wp-content/uploads/2019/11/breathtaking-online-shopping-statistics-you-never-knew.png"
          alt="New Season Arrivals"
        />

        {/* Overlay */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto text-neutral-600">
            <h5 className="text-4xl sm:text-5xl font-light mb-4">
              Mega Sale !!!
            </h5>
            <p className="text-lg sm:text-xl hidden sm:block max-w-xl">
              This is a wider card with supporting text below as a natural
              lead-in to additional content. This content is a little bit longer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
