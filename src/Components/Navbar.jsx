import React, { useState } from "react";
import { CiSearch, CiMenuFries, CiShoppingCart } from "react-icons/ci";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  return (
    <nav className="flex justify-between items-center p-5 max-w-7xl mx-auto">
      {/* Left Side  */}
      <ul className="flex gap-5 items-center flex-1">
        <li
          className="flex items-center gap-2 cursor-pointer hover:text-gray-600 transition-colors"
          onClick={() => setVisible(true)}
        >
          <CiMenuFries strokeWidth={1} />
          <span className="hidden md:inline">Menu</span>
        </li>
        <li
          className="flex items-center gap-2 cursor-pointer hover:text-gray-600 transition-colors"
          onClick={() => setShowSearch(true)}
        >
          <CiSearch strokeWidth={1} />
          <span className="hidden md:inline">Search</span>
        </li>
      </ul>

      {/* Center */}
      <div
        className="font-bold text-1xl tracking-tighter whitespace-nowra"
        id="prata-regular"
      >
        HAM THE CREATOR
      </div>

      {/* Right Side  */}
      <div className="flex gap-5 items-center flex-1 justify-end">
        <a
          href="tel:+923259109176"
          className="text-sm font-medium hover:underline hidden sm:block hover:text-gray-600"
        >
          CALL US.
        </a>
        <Link to="/cart">
          <div className="relative cursor-pointer hover:text-gray-600 transition-colors">
            <CiShoppingCart size={22} />
            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
              0
            </span>
          </div>
        </Link>
      </div>

      {/* Search Bar*/}
      <div
        className={`absolute top-0 left-0 w-full bg-white z-20 transition-all duration-300 overflow-hidden ${
          showSearch ? "h-20 border-b" : "h-0"
        }`}
      >
        <div className="flex items-center justify-center h-full max-w-7xl mx-auto px-5 gap-3">
          <CiSearch size={20} />
          <input
            type="text"
            placeholder="Search for product's"
            className="flex-1 outline-none text-sm md:text-base"
            autoFocus={showSearch}
          />
          <div
            onClick={() => setShowSearch(false)}
            className="flex items-center gap-3 p-3 cursor-pointer"
          >
            <p className="h-4  text-red-900 font-bold">X</p>
            <p className="h-4 ">BACK</p>
          </div>
        </div>
      </div>

      {/* Side-Bar For small screen  */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${
          visible ? "w-full" : "w-0"
        }`}
      >
        <div className="flex flex-col text-gray-600">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-3 p-3 cursor-pointer bg-black text-white"
          >
            <p className="h-4 rotate-180 text-white font-bold">X</p>
            <p>BACK</p>
          </div>
          <Link className="py-2 font-bold pl-6 cursor-pointer border" to="/">
            HOME
          </Link>
          <Link
            className="py-2 pl-6 font-bold cursor-pointer border"
            to="/cart"
          >
            CART
          </Link>
          <Link
            className="py-2 pl-6 font-bold cursor-pointer border"
            to="/collection"
          >
            COLLECTION
          </Link>
          <Link
            className="py-2 pl-6 font-bold cursor-pointer border"
            to="/about"
          >
            ABOUT
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
