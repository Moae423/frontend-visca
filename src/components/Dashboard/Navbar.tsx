import Image from "next/image";
import avatar from "@/assets/image/Avatar.jpg";
import Link from "next/link";

const dataNavbar = [
  { name: "Dashboard", link: "/dashboard" },
  { name: "Teacher", link: "#" },
  { name: "Student", link: "#" },
];
const Navbar = () => {
  return (
    <nav className="container mx-auto max-w-4xl fixed top-4 left-0 right-0 flex justify-between items-center py-4 px-8 bg-gray-800 text-white rounded-full">
      <Link href={"/dashboard"}>
        <h1 className="text-3xl font-bold">VISCA</h1>
      </Link>

      <ul className="flex items-center gap-5">
        {dataNavbar.map((nav, index) => (
          <li key={index}>
            <Link
              href={nav.link}
              className="text-gray-400 hover:text-white hover:underline underline-offset-8 transition duration-300 ease-in-out"
            >
              {nav.name}
            </Link>
          </li>
        ))}
      </ul>
      {/* profile */}
      <div className="rounded-full ">
        <Image
          src={avatar}
          alt="Avatar"
          className="w-10 h-10 object-cover rounded-full"
        />
      </div>
      {/* profile */}
    </nav>
  );
};

export default Navbar;
