import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import React from "react";

interface Provider {
  id: string;
  label: string;
  icon: React.JSX.Element; 
  className: string;
}

export const providers: Provider[] = [
  {
    id: "google",
    label: "Continue with Google",
    icon: <FcGoogle size={20} />,
    className: "border border-gray-300 hover:bg-gray-50 text-gray-700",
  },
  {
    id: "github",
    label: "Continue with GitHub",
    icon: <FaGithub size={20} className="text-gray-900" />,
    className: "border border-gray-300 hover:bg-gray-50 text-gray-700",
  },
];
