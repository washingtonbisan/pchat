"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { Children, useState } from "react";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  // const [queryClient] = useState(()=> new QueryClient())

  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
