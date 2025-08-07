"use client";
import { Boska } from "@/assets/font/font";
import BackgroundImage from "@/components/BackgroundImage";
import Button from "@/components/Button";
import React from "react";
import useLogin from "./hooks/useLogin";
import Link from "next/link";

const LoginPage = () => {
  const {
    email,
    password,
    handleEmailChange,
    handlePasswordChange,
    handleLogin,
  } = useLogin();

  return (
    <section className="relative min-h-screen">
      <BackgroundImage />
      <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center md:justify-center h-screen p-10 gap-8">
        <h1
          className={`${Boska.className} text-5xl  lg:text-[6rem] font-bold max-w-md text-center md:text-start`}
        >
          Visca University
        </h1>
        <form
          onSubmit={handleLogin}
          className="border-2 backdrop-blur-xs   p-10 rounded-xl max-w-md w-full "
        >
          <div className="flex flex-col my-3">
            <label htmlFor="Email" className="text-white">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={handleEmailChange}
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
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter your Password"
              className="p-2 rounded-md bg-gray-200 text-black "
            />
          </div>
          <div className="flex flex-col md:flex-row items-center gap-2 my-3 ">
            <p>Doesn&apos;t have an account?</p>
            <Link href={""}>
              <span className="text-blue-500 hover:underline transition duration-300 ease-in-out">
                Contact Our Admin
              </span>
            </Link>
          </div>
          <div className="flex items-center w-full">
            <Button type="submit" className="w-full">
              Login
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default LoginPage;
