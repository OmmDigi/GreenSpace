"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

interface IProps {
  children: React.ReactNode;
}

export default function AOSProvider({ children }: IProps) {
  useEffect(() => {
    AOS.init({
      duration: 700, // Animation duration in milliseconds
      once: true, // Animation runs only once
      offset: 60, // Trigger threshold: px the element must scroll past the anchor point before animating (default 120)
      anchorPlacement: "top-bottom", // Which part of the element meets which part of the viewport to start (element-top hits viewport-bottom)
    });
  }, []);

  return children; // This component doesn't render anything, it just initializes AOS
}
