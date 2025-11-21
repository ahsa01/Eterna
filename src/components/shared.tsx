

import { LucideIcon } from "lucide-react";

// Props for a reusable icon button component
interface IconButtonProps {
  icon: LucideIcon;            // Accept any Lucide icon component
  onClick?: () => void;        // Optional event handler
  className?: string;          // Extra styling if needed
}

export const IconButton = ({
  icon: IconElement,
  onClick,
  className = "",
}: IconButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/5 hover:text-white ${className}`}
    >
      <IconElement size={18} />
    </button>
  );
};

// Simple vertical divider used in toolbars or action groups
export const Separator = ({ className = "" }: { className?: string }) => {
  return <div className={`w-[1px] h-4 bg-gray-800 ${className}`} />;
};
