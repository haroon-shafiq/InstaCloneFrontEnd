'use client';
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
export const ClientProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <Toaster position="top-right" richColors closeButton />
      {children}
    </SessionProvider>
  );
}