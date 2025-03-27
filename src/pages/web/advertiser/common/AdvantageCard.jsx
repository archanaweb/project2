import React from "react";

const AdvantageCard = ({ item }) => {
  return (
    <div className="bg-white text-[#FF5300] p-6 rounded-[20px] shadow-[0px_4px_25px_0_#FF5300] flex-[1_1_380px] min-h-[382px] 
        transition-all duration-500 ease-in-out 
        hover:bg-[#FF5300] hover:text-white border hover:border-white">
      <div className="flex flex-col">
        <div className="flex gap-4 items-center">
          {React.cloneElement(item.img, { color: "currentColor" })}
          <h3 className="text-[20px] font-extrabold">{item.title}</h3>
        </div>

        <p className="text-sm font-extrabold">{item.subtitle}</p>
      </div>

      <div className="mt-6">
        <p className="text-sm font-medium">{item.text}</p>
      </div>
    </div>
  );
};

export default AdvantageCard;
