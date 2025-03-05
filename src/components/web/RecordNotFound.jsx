const RecordNotFound = () => {
  return (
    <div className="flex items-center flex-col gap-4 justify-center border-2 border-[#ddd] min-h-[300px] my-12 rounded-[10px]">
      <img
        src="https://i.ibb.co/4FFHQz1/browser.png"
        alt="not_found"
        className="h-[100px]"
      />
      <p>Unfortunately we couldnt find any offer or survey for your profile.</p>
      <p>Try again in a few hours.</p>
    </div>
  );
};

export default RecordNotFound;
