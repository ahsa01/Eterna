
import React from "react";
import {
  Search,
  Bell,
  Star,
  ChevronDown,
  Layers,
  Wallet,
  UserCog,
  DollarSign,
} from "lucide-react";

const PageHeader = () => {
  return (
    <header className="flex items-center justify-between h-[72px] px-6 bg-[#050505] border-b border-gray-800 text-gray-200">
      
      {/* Left: Logo + Navigation */}
      <div className="flex items-center gap-12">

        {/* Simple triangle logo */}
        <div className="flex items-center justify-center">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            className="fill-white -translate-y-0.5"
          >
            <path d="M12 2L2 22h20L12 2z" />
          </svg>
        </div>

        {/* Main Nav */}
        <nav className="flex items-center space-x-8 text-[15px] font-medium">
          <a className="text-white hover:text-gray-300 transition-colors" href="#">
            Discover
          </a>
          <a className="text-[#4d8cff] hover:text-blue-400 transition-colors" href="#">
            Pulse
          </a>
          <a className="text-white hover:text-gray-300 transition-colors" href="#">
            Trackers
          </a>
          <a className="text-white hover:text-gray-300 transition-colors" href="#">
            Perpetuals
          </a>
          <a className="text-white hover:text-gray-300 transition-colors" href="#">
            Yield
          </a>
          <a className="text-white hover:text-gray-300 transition-colors" href="#">
            Vision
          </a>
          <a className="text-white hover:text-gray-300 transition-colors" href="#">
            Portfolio
          </a>
        </nav>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">

        {/* Search */}
        <button className="w-10 h-10 rounded-full bg-[#1a1b1e] border border-gray-800/50 hover:bg-gray-800 flex items-center justify-center">
          <Search size={18} />
        </button>

        {/* Network Selector */}
        <button className="h-10 px-4 bg-[#0d1f1f] border border-[#1a3333] rounded-full flex items-center gap-2 hover:bg-[#132b2b]">
          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-teal-400 flex items-center justify-center">
            <Layers size={10} className="text-black" />
          </div>
          <span className="text-sm font-semibold">SOL</span>
          <ChevronDown size={14} className="text-gray-400" />
        </button>

        {/* Deposit */}
        <button className="h-10 px-6 rounded-full bg-[#4365ff] hover:bg-blue-600 text-white text-sm font-semibold shadow-[0_0_15px_rgba(67,101,255,0.3)]">
          Deposit
        </button>

        {/* Star */}
        <button className="w-10 h-10 rounded-full bg-[#1a1b1e] border border-gray-800/50 hover:bg-gray-800 flex items-center justify-center">
          <Star size={18} />
        </button>

        {/* Notifications */}
        <button className="w-10 h-10 rounded-full bg-[#1a1b1e] border border-gray-800/50 hover:bg-gray-800 flex items-center justify-center">
          <Bell size={18} />
        </button>

        {/* Wallet */}
        <button className="h-10 pl-4 pr-2 rounded-full bg-[#1a1b1e] border border-gray-800 hover:bg-gray-800 flex items-center gap-3">

          <Wallet size={18} />

          {/* SOL Balance */}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-gradient-to-r from-purple-400 to-teal-400" />
            <span className="text-sm font-medium">0</span>
          </div>

          <div className="w-[1px] h-4 bg-gray-700" />

          {/* USD Balance */}
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded-full bg-teal-900 border border-teal-500 flex items-center justify-center">
              <DollarSign size={10} className="text-teal-400" />
            </div>
            <span className="text-sm font-medium">0</span>
          </div>

          <ChevronDown size={14} className="text-gray-400" />
        </button>

        {/* User Settings */}
        <button className="w-10 h-10 rounded-full bg-[#1a1b1e] border border-gray-800/50 hover:bg-gray-800 flex items-center justify-center">
          <UserCog size={18} />
        </button>

      </div>
    </header>
  );
};

export default PageHeader;
