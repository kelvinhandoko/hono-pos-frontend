"use client";
import MotionProvider from "@/provider/motionProvider";
import ReactQueryProvider from "@/provider/reactQueryProvider";
import { FC, ReactNode } from "react";

interface ProviderProps {
  children: ReactNode;
}

const Provider: FC<ProviderProps> = ({ children }) => {
  return (
    <ReactQueryProvider>
      <MotionProvider>{children}</MotionProvider>
    </ReactQueryProvider>
  );
};

export default Provider;
