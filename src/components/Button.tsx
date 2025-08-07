import { Switzer } from "@/assets/font/font";
import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const Button: React.FC<ButtonProps> = ({
  children,
  className,
  type,
  onClick,
  disabled,
  ...props
}) => {
  return (
    <button
      className={`
        ${Switzer.className} 
        
        px-8 py-3 
        cursor-pointer 
        text-lg font-semibold 
        border-[#FFECD1] hover:border-[#001524] border-1 
        text-white hover:text-[#001524] 
        rounded-lg 
        hover:bg-[#FFECD1] 
        hover:-translate-y-1 active:translate-y-2 
        transition duration-300 ease-in-out 
        backdrop-blur-xs
         ${className ?? ""}
      `}
      {...props}
      type={type || "button"}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
