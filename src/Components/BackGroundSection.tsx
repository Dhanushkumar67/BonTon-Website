import React from "react";

interface BackgroundSectionProps {
  image: string;
  /** height will be applied to the absolute background; usually use "h-full" when used inside a relative wrapper */
  height?: string;
  topGradientHeight?: string;
  bottomGradientHeight?: string;
  overlayOpacity?: number;
  className?: string;
}

const BackgroundSection: React.FC<BackgroundSectionProps> = ({
  image,
  height = "h-full",
  topGradientHeight = "h-24",
  bottomGradientHeight = "h-24",
  overlayOpacity = 0.2,
  className = "",
}) => {
  return (
    // This div must be placed inside a parent with `relative` so `absolute inset-0` covers the parent
    <div
      className={`absolute left-0 right-0 top-0 ${height} -z-10 ${className}`}
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
      }}
      aria-hidden
    >
      {/* Top fade */}
      <div
        className={`absolute top-0 left-0 w-full ${topGradientHeight} bg-gradient-to-b from-black to-transparent`}
      />

      {/* Bottom fade */}
      <div
        className={`absolute bottom-0 left-0 w-full ${bottomGradientHeight} bg-gradient-to-t from-black to-transparent`}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `rgba(0,0,0,${overlayOpacity})` }}
      />
    </div>
  );
};

export default BackgroundSection;
