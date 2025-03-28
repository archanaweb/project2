import React from "react";

const TraficTypeCard = ({item}) => {
  return (
    <div className="rounded-[20px] overflow-hidden min-w-[270px] flex-[1_1_270px] shadow-[0px_4px_10px_0_#FFBFA0] min-h-[454px] bg-white">
      <div className={`py-3 px-4`} style={{
        background: item.header.style.bg
      }}>
        {React.cloneElement(item.icon)}
        <div className="flex flex-col mt-8">
          <h2 className={`text-[32px] font-bold text-[${item.header.style.text}] leading-8`}>{item.header.title}</h2>
          <p className={`text-[15px] font-bold text-[${item.header.style.text}]`}>{item.header.subtitle}</p>
        </div>
      </div>

      <div className="bg-white py-3 px-4 flex flex-col gap-6">
        <p className="text-[13px] font-bold text-[#0A1F59] h-14">
          {item.body.title}
        </p>
        <p className="text-[15px] font-normal text-[#0A1F59] text-center">
          {item.body.text}
        </p>
      </div>
    </div>
  );
};

export default TraficTypeCard;
