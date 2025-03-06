function OfferwallError({ error }) {
  return (
    <div className="bg-white w-full p-[14px] max-sm:p-[8px] rounded-[10px] gap-[10px] min-h-[200px] shadow-inner flex flex-col items-center justify-center">
      {error ?? "Invalid Publisher: Publisher ID required."}
    </div>
  );
}

export default OfferwallError;
