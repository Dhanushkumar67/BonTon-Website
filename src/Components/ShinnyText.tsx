import React, { type ReactNode, type ComponentProps } from "react";

interface ShinyTextProps extends ComponentProps<"span"> {
  children: ReactNode;
  speedInMs?: number;
}

const ShinyText = ({
  children,
  speedInMs = 5000,
  className = "",
  ...props
}: ShinyTextProps) => {
  return (
    <span
      className={`inline-flex items-end pb-[10px]
        bg-gradient-to-r from-orange-400 via-white to-orange-400 
        bg-clip-text text-transparent ${className}`}
      style={{
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        animation: `shine ${speedInMs}ms linear infinite`,
      }}
      {...props}
    >
      {children}

      <style>
        {`
          @keyframes shine {
            0% { background-position: 200% center; }
            100% { background-position: -200% center; }
          }
        `}
      </style>
    </span>
  );
};

export default ShinyText;
