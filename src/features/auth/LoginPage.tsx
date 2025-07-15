import { Boska } from "@/assets/font/font";
import BackgroundImage from "@/components/BackgroundImage";
import Button from "@/components/Button";
import React from "react";

const LoginPage = () => {
  return (
    <section className="relative min-h-screen">
      <BackgroundImage />
      <div className="absolute inset-0 flex items-center justify-evenly h-screen gap-8">
        <h1
          className={`${Boska.className} text-3xlmd:text-5xl lg:text-[7rem] font-bold`}
        >
          Visca <br /> University
        </h1>
        <form className="border-2 backdrop-blur-xs   p-10 rounded-xl max-w-md w-full ">
          <div className="flex flex-col my-3">
            <label htmlFor="Email" className="text-white">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="p-2 rounded-md bg-gray-200 text-black"
            />
          </div>
          <div className="flex flex-col my-3">
            <label htmlFor="Password" className="text-white">
              Password
            </label>
            <input
              type="password"
              id="Password"
              placeholder="Enter your Password"
              className="p-2 rounded-md bg-gray-200 text-black "
            />
          </div>
          <div className="flex items-center w-full">
            <Button className="w-full">Login</Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default LoginPage;
