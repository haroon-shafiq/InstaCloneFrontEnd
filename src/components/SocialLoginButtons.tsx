import { providers } from "@/constants/SocialLoginProviders";
import { signIn } from "next-auth/react";


export const SocialLoginButtons = ({ callbackUrl = "/dashboard", disabled= false }) => {
  return (
    <div className="flex flex-col gap-3 w-full">
      {providers.map(({ id, label, icon, className }) => (
        <button
          key={id}
          onClick={() => signIn(id, { callbackUrl })}
          disabled={disabled}
          className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-lg transition-colors text-sm font-medium ${className}`}
        >
          {icon}
          {label}
        </button>
      ))}
    </div>
  );
};