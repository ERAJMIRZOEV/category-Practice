import type { ReactNode } from "react";



interface ContainerProps {
  children: ReactNode;
  maxWidth?: "640px" | "1024px";
  className?: string;
}

export default function Container({
  children,
  maxWidth = "1024px",
  className = "",
}: ContainerProps) {
  const widthClass = maxWidth === "640px" ? "max-w-[640px]" : "max-w-[1024px]";

  return (
    <div className={`mx-auto w-full ${widthClass} px-4 xl:px-0 ${className}`}>
      {children}
    </div>
  );
}