"use client";

import { Toaster } from "sonner";
import React from 'react';

interface ToastProviderProps {
  children: React.ReactNode;
}

export const ToastProvider = ({ children }: ToastProviderProps) => {
  return (
    <>
      <Toaster
        position="top-right"
        richColors
        theme="light"
        closeButton
        duration={2500} 
      />
      {children}
    </>
  );
};
