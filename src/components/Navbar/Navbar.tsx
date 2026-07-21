import { Link } from "react-router-dom";
import { navData } from '../../data/navData';
import MobileMenu from "./MobileMenu";
import { useState } from "react";
function Navbar() {
  // const NavLinks = [
  //   { name: "Home", path: "/" },
  //   { name: "About", path: "/about" },
  //   { name: "Menu", path: "/menu" },
  //   { name: "Gallery", path: "/gallery" },
  //   { name: "Reservation", path: "/reservation" },
  //   { name: "Contact", path: "/contact" },
  // ];
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl flex h-20 items-center justify-between px-6">
        <Link to="" className="text-2xl font-bold text-red-700">
          The Special Table
        </Link>
        {/* Desktop Menu */}
        
        <nav className="hidden items-center gap-8 md:flex">
          {navData.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="relative font-medium text-gray-700 transition-all duration-300 hover:text-red-600 hover:border-b-red-600"
            >
              {item.name}
            </a>
          ))}
        </nav>
        {/* Button */}
        <a
          href="#reservation"
          className="
rounded-full
bg-red-600
px-6
py-3
font-semibold
text-white
transition-all
duration-300
hover:bg-red-700
hover:scale-105
"
        >
          Book Table
        </a>

        {/* Mobile Icon */}
        <MobileMenu isOpen={isOpen} setIsOpen={setIsOpen} />

      </div>
    </header>
  );
}

export default Navbar;
