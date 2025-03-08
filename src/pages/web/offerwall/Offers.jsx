import { useSelector, useDispatch } from "react-redux";
import { useGetOffersMutation } from "../../../services/web/offerwall";
import { useCallback, useEffect, useState } from "react";
import OfferCard from "./OfferCard";
import OfferModal from "./common/OfferModal";
import { OfferwallLoading } from "./common/OfferwallLoading";
import { useSearchParams } from "react-router-dom";
import { fetchIP } from "../../../features/web/offerwallSlice";
import OfferwallError from "./common/OfferwallError";

const Offers = () => {
  const dispatch = useDispatch();
  const { isOfferModal, deviceType, ip } = useSelector((store) => store.offerwall);
  const [getOffers] = useGetOffersMutation();

  const [page, setPage] = useState(1);
  const [offers, setOffers] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  const [searchParams] = useSearchParams();

  const pubId = searchParams.get("pubId");
  const appId = searchParams.get("appId");
  const sid = searchParams.get("SID");

  // Memoize the getOffers function
  const fetchOffers = useCallback(
    async (page, deviceType) => {
      if (!ip) return; // Don't fetch if IP is not available

      setIsFetching(true);
      try {
        const values = { uid: pubId, sid, type: deviceType ?? "All", ip, page };
        if (appId) {
          values.app_id = appId;
        }
        if (page === 1) {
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
    [getOffers, ip]
  );

  useEffect(() => {
    if (!ip) {
      dispatch(fetchIP());
    }
  }, [dispatch, ip]);

  useEffect(() => {
    if (ip) {
      fetchOffers(1, deviceType);
    }
  }, [fetchOffers, deviceType, ip]);

  useEffect(() => {
    if (page > 1 && ip) {
      fetchOffers(page, deviceType);
    }
  }, [fetchOffers, page, deviceType, ip]);
  const isTrue = true;

  // Scroll to load offers
  const handleScroll = useCallback(() => {
    const scrollHeight = document.documentElement.scrollHeight;
    const currentScroll = window.innerHeight + document.documentElement.scrollTop;

    if (currentScroll + 100 >= scrollHeight && !isFetching && page < totalPages) {
      setPage((prevPage) => prevPage + 1);
    }
  }, [isFetching, page, totalPages]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);


  return (
    <>
      {offers?.map((item, index) => (
        <OfferCard key={item._id + "_" + index} offerDetails={item} />
      ))}

      {
        offers.length == 0 && (
          <OfferwallError error={`We could'nt find a offers for your profile.`} />
        )
      }

      {/* Offerwall Loading */}
      {isFetching && <OfferwallLoading />}

      {/* Offer Modal */}
      {isOfferModal && <OfferModal />}
    </>
  );
};

export default Offers;
