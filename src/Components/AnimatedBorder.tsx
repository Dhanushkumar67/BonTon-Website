import React from "react";

const BorderLine: React.FC = () => {
    return (
        <div className="relative w-full h-screen bg-[#1a1a1a] flex items-center justify-center">
            {/* Orange step line */}
            <div className="absolute bottom-0 left-0 w-[85%] h-[10px] bg-orange-500 shadow-[0_0_10px_#ff7b00]">
                {/* Vertical step up */}
                <div className="absolute right-0 bottom-0 w-[10px] h-[25%] bg-orange-500"></div>
                {/* Horizontal top line */}
                <div className="absolute right-0 top-0 w-[15%] h-[10px] bg-orange-500"></div>
            </div>
        </div>
    );
};

export default BorderLine;
