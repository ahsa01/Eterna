


import {
  Settings,
  Wallet,
  Twitter,
  Compass,
  Activity,
  BarChart3,
  ChevronDown,
  Bell,
  Palette,
  LayoutTemplate,
  FileText,
  Gamepad2,
} from "lucide-react";

// Simple thin divider between control blocks
const Divider = () => <div className="mx-2 h-4 w-px bg-gray-800" />;

// Compact quick-action item with optional alert dot
const MiniStatusButton = ({
  icon: Icon,
  text,
  notify,
}: {
  icon: any;
  text: string;
  notify?: boolean;
}) => (
  <button className="relative flex items-center gap-1.5 px-2 py-1 text-[11px] text-gray-400 transition-colors hover:text-white">
    <Icon size={14} className="text-gray-500 group-hover:text-gray-300" />
    <span>{text}</span>

    {notify && (
      <span className="absolute right-0 top-1 h-1.5 w-1.5 rounded-full bg-pink-500" />
    )}
  </button>
);

const StatusBar = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 flex h-9 items-center justify-between bg-[#0a0b0e] border-t border-gray-800 px-2 select-none">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-1">

        {/* Preset Selector */}
        <button className="flex items-center gap-2 rounded bg-[#1e293b] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-blue-400 transition-colors border border-blue-900/30 hover:bg-[#334155]">
          <Settings size={12} />
          Preset 1
        </button>

        {/* Wallet / Balance */}
        <button className="ml-2 flex items-center gap-2 rounded-full bg-[#15161a] px-3 py-1 text-[11px] text-gray-300 transition-colors border border-gray-800 hover:border-gray-700">
          <Wallet size={12} className="text-gray-500" />
          <span>1</span>
          <span className="font-bold text-blue-400">≡</span>
          <span>0</span>
          <ChevronDown size={12} className="text-gray-500" />
        </button>

        <Divider />

        {/* Single Settings Button */}
        <button className="p-1.5 text-gray-500 transition-colors hover:text-white">
          <Settings size={14} />
        </button>

        {/* Status Items */}
        <MiniStatusButton icon={Wallet} text="Wallet" notify />
        <MiniStatusButton icon={Twitter} text="Twitter" notify />
        <MiniStatusButton icon={Compass} text="Explore" notify />
        <MiniStatusButton icon={Activity} text="Pulse" notify />
        <MiniStatusButton icon={BarChart3} text="PnL" />

        <Divider />

        {/* Avatar Pills */}
        <div className="flex items-center gap-2 rounded-full border border-gray-800/50 bg-[#15161a] px-2 py-0.5">
          <div className="flex -space-x-1">
            <span className="text-[10px]">💊</span>
            <span className="text-[10px]">🦊</span>
          </div>
        </div>

        {/* SOL Price */}
        <div className="flex items-center gap-1.5 px-2">
          <span className="text-[11px] font-bold text-blue-400">≡</span>
          <span className="font-mono text-[11px] text-[#14F195]">$130.51</span>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-2">

        {/* Network/Connection */}
        <div className="flex items-center gap-2 rounded border border-[#064e3b] bg-[#064e3b]/30 px-3 py-0.5 text-[11px] text-[#34d399]">
          <div className="h-2 w-2 animate-pulse rounded-full bg-[#34d399]" />
          Connection stable
        </div>

        {/* Region Dropdown */}
        <button className="flex items-center gap-1 px-2 text-[11px] font-medium text-gray-300 transition-colors hover:text-white">
          GLOBAL
          <ChevronDown size={12} />
        </button>

        <Divider />

        {/* Quick Tools */}
        <button className="p-1.5 text-gray-400 transition-colors hover:text-white">
          <LayoutTemplate size={14} />
        </button>
        <button className="p-1.5 text-gray-400 transition-colors hover:text-white">
          <Bell size={14} />
        </button>
        <button className="p-1.5 text-gray-400 transition-colors hover:text-white">
          <Palette size={14} />
        </button>

        <Divider />

        {/* Social + Docs */}
        <div className="flex items-center gap-3 px-2">
          <Gamepad2
            size={14}
            className="cursor-pointer text-gray-500 transition-colors hover:text-[#5865F2]"
          />
          <Twitter
            size={14}
            className="cursor-pointer text-gray-500 transition-colors hover:text-white"
          />

          <button className="flex items-center gap-1 text-[11px] text-gray-400 transition-colors hover:text-white">
            <FileText size={14} />
            Docs
          </button>
        </div>
      </div>
    </footer>
  );
};

export default StatusBar;
