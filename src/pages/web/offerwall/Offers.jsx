import { useSelector } from "react-redux";
import { useGetOffersMutation } from "../../../services/web/offerwall";
import { useCallback, useEffect, useState } from "react";
import OfferCard from "./OfferCard";
import OfferModal from "./common/OfferModal";
import { OfferwallLoading } from "./common/OfferwallLoading";
import { useSearchParams } from "react-router-dom";
import useGetIP from "../../../hooks/get-ip";
import OfferwallError from "./common/OfferwallError";

const Offers = () => {
  const { isOfferModal, deviceType } = useSelector((store) => store.offerwall);
  const [getOffers] = useGetOffersMutation();

  const [page, setPage] = useState(1);
  const [offers, setOffers] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  const [searchParams] = useSearchParams();

  const pubId = searchParams.get('pubId'); 
  const appId = searchParams.get('appId'); 
  const sid = searchParams.get('SID'); 
  const ip = useGetIP();

  // Memoize the getOffers function
  const fetchOffers = useCallback(
    async (page, deviceType) => {
      setIsFetching(true);
      try {
        const values = {uid: pubId, sid, type: deviceType ?? 'All', ip, page};
        if(appId){
          values.app_id = appId;
        }
        if(page == 1){
          setOffers([]);
        }
        const response = await getOffers(values).unwrap();
        setOffers((prevOffers) => [...prevOffers, ...response.data?.offers]);
        setTotalPages(response?.data.totalPages);
      } catch (error) {
        console.error("Error fetching offers:", error);
      } finally {
        setIsFetching(false);
      }
    },
    [getOffers]
  );

  useEffect(() => {
    fetchOffers(1, deviceType);
  }, [fetchOffers, deviceType]);

   // Fetch more offers when page updates
   useEffect(() => {
    if (page > 1) {
      fetchOffers(page, deviceType);
    }
  }, [fetchOffers, page, deviceType]);

  // Scroll to load offers
  const handleScroll = useCallback(() => {
    const scrollHeight = document.documentElement.scrollHeight;
    const currentScroll =
      window.innerHeight + document.documentElement.scrollTop;

    if (currentScroll + 100 >= scrollHeight && !isFetching && page < totalPages) {
      setPage((prevPage) => prevPage + 1);
    }
  }, [isFetching, page, totalPages]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  if(ip == '') return (<OfferwallError error="Ip not found" />);

  return (
    <>
      {offers?.map((item, index) => {
        return <OfferCard key={item._id + "_" + index} offerDetails={item} />;
      })}

      {/* Offerwall Loading */}
      {isFetching && <OfferwallLoading />}

      {/* Offer Modal */}
      {isOfferModal && <OfferModal />}
    </>
  );
};

export default Offers;


