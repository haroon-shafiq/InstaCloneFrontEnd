'use client';
import { FollowProvider } from "@/context/FollowContext";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
export const ClientProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <FollowProvider>
        <Toaster position="top-right" richColors closeButton />
        {children}
      </FollowProvider>
    </SessionProvider>
  );
}