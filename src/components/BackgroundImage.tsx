import React from "react";

const BackgroundImage = () => {
  return (
    <>
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/School.jpg')" }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black to-[#78290F] opacity-70"></div>
    </>
  );
};

export default BackgroundImage;
