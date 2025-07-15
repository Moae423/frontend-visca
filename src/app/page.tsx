import { Switzer, Boska } from "@/assets/font/font";
import BackgroundImage from "@/components/BackgroundImage";
import Button from "@/components/Button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative h-screen">
      <BackgroundImage />

      {/* Content */}
      <div
        className={`relative z-10 flex flex-col gap-8 items-center justify-center h-full text-center text-white px-4`}
      >
        <div className="flex flex-col gap-3">
          <h1
            className={`${Boska.className} text-5xl md:text-7xl lg:text-9xl font-bold text-keramel`}
          >
            Visca University
          </h1>
          <p
            className={`${Switzer.className} text-md md:text-lg  max-w-xl md:max-w-3xl  lg:max-w-5xl text-gray-100`}
          >
            Welcome to Visca University, where we empower students to achieve
            excellence through innovative education and a vibrant community.
            Join us in shaping the future with knowledge, creativity, and
            passion.
          </p>
        </div>
        <div className="flex items-center gap-5">
          <Link href={"/login"}>
            <Button className="bg-[#001524]  text-white hover:text-[#ffffff] border-2  hover:bg-transparent">
              Sign In
            </Button>
          </Link>
          <Link href={""}>
            <Button>Learn More</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
