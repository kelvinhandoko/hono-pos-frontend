"use client";
import { FC, ReactNode } from "react";
import { domAnimation, LazyMotion } from "motion/react";
interface MotionProvideeProps {
  children: ReactNode;
}

const MotionProvider: FC<MotionProvideeProps> = ({ children }) => {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
};

export default MotionProvider;
