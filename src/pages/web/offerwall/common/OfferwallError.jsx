function OfferwallError({ error }) {
  return (
    <div className="bg-white w-full p-[14px] max-sm:p-[8px] rounded-[10px] gap-[10px] min-h-[200px] flex flex-col items-center justify-center">

      <div className="max-w-[500px] max-h-[405px]">
            <img src="./error.png" alt="opinion-offerwall-error"  className="w-full"/>
      </div>

      <p className="text-[16px] font-medium text-[#1E1E1E]"> <strong>Unfortunately,</strong>{' ' + error ?? "Invalid Publisher: Publisher ID required."}</p>

      <p className="text-[14px] font-medium text-[#1E1E1E]">Try again in a few hours.</p>
      
    </div>
  );
}

export default OfferwallError;
