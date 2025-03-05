const Iframe = () => {
  return (
    <iframe
      src={`${window.location.origin}/offerwall`}
      title="Offerwall"
      className="w-full h-full"
      frameBorder="0"
      allowFullScreen
    ></iframe>
  );
};

export default Iframe;
