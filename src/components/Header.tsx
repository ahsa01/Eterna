

"use client";
import React from "react";
import {
  Search,
  Bell,
  Star,
  ChevronDown,
  Wallet,
  UserCog,
  Layers,
  DollarSign,
} from "lucide-react";

const Header = () => {
  return (
    <header className="flex items-center justify-between px-6 h-16 bg-[#060606] border-b border-[#1d1d1d] text-gray-100">
      
      {/* Logo + Primary Links */}
      <div className="flex items-center space-x-10">
        <div className="flex items-center">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            className="text-white fill-current"
          >
            <path d="M12 2L2 22h20L12 2z" />
          </svg>
        </div>

        <ul className="flex items-center space-x-7 text-sm font-medium">
          {[
            "Explore",
            "Pulse",
            "Track",
            "Derivatives",
            "Earnings",
            "Insights",
            "Holdings",
          ].map((item, idx) => (
            <li
              key={idx}
              className={`cursor-pointer transition-colors ${
                item === "Pulse"
                  ? "text-[#4e89ff]"
                  : "hover:text-gray-300 text-white"
              }`}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center space-x-3">

        <button className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1b1c1e] border border-[#2a2a2a] hover:bg-[#2a2b2e]">
          <Search size={17} />
        </button>

        <button className="flex items-center h-9 px-4 rounded-full bg-[#102020] border border-[#264545] hover:bg-[#153030] text-white space-x-2">
          <span className="w-4 h-4 rounded-full bg-gradient-to-br from-purple-400 to-teal-500 flex items-center justify-center">
            <Layers size={9} className="text-black" />
          </span>
          <span className="text-sm font-semibold">SOL</span>
          <ChevronDown size={13} className="text-gray-400" />
        </button>

        <button className="h-9 px-5 rounded-full bg-[#3c63ff] hover:bg-[#2d51e7] text-sm font-semibold shadow-[0_0_10px_rgba(60,99,255,0.3)]">
          Add Funds
        </button>

        <button className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1b1c1e] border border-[#2a2a2a] hover:bg-[#2a2b2e]">
          <Star size={17} />
        </button>

        <button className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1b1c1e] border border-[#2a2a2a] hover:bg-[#2a2b2e]">
          <Bell size={17} />
        </button>

        <button className="flex items-center bg-[#1b1c1e] border border-[#2a2a2a] hover:bg-[#2a2b2e] h-9 pl-4 pr-2 rounded-full space-x-3">

          <Wallet size={17} />

          <div className="flex items-center space-x-1">
            <span className="w-3 h-3 rounded-sm bg-gradient-to-r from-purple-400 to-teal-500"></span>
            <span className="text-sm font-medium">0</span>
          </div>

          <div className="h-4 w-px bg-gray-700"></div>

          <div className="flex items-center space-x-1">
            <span className="w-4 h-4 rounded-full bg-[#0c2e2e] border border-teal-500 flex items-center justify-center">
              <DollarSign size={9} className="text-teal-400" />
            </span>
            <span className="text-sm font-medium">0</span>
          </div>

          <ChevronDown size={13} className="text-gray-400" />
        </button>

        <button className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1b1c1e] border border-[#2a2a2a] hover:bg-[#2a2b2e]">
          <UserCog size={17} />
        </button>
      </div>
    </header>
  );
};

export default Header;
