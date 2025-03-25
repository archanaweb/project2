import { useSelector, useDispatch } from "react-redux";
import { useGetOffersMutation } from "../../../services/web/offerwall";
import { useCallback, useEffect, useState } from "react";
import OfferCard from "./OfferCard";
import OfferModal from "./common/OfferModal";
import { OfferwallLoading } from "./common/OfferwallLoading";
import { useSearchParams } from "react-router-dom";
import { fetchIP } from "../../../features/web/offerwallSlice";
import OfferwallError from "./common/OfferwallError";

const Offers = ({ page, setPage }) => {
  const dispatch = useDispatch();
  const { isOfferModal, os, ip } = useSelector((store) => store.offerwall);
  const [getOffers] = useGetOffersMutation();

  const [offers, setOffers] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  const [searchParams] = useSearchParams();

  const pubId = searchParams.get("pubId");
  const appId = searchParams.get("appId");
  const sid = searchParams.get("SID");

  // Memoize the getOffers function
  const fetchOffers = useCallback(
    async (page, os) => {
      if (!ip) return;

      setIsFetching(true);
      try {
        const values = { uid: pubId, sid, type: os, ip, page };
        if (appId) {
          values.app_id = appId;
        }
        if (page === 1) {
          setOffers([]);
        }
        const response = await getOffers(values).unwrap();
        setOffers((prevOffers) => [...prevOffers,  ...(response.data?.offers || [])]);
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
      fetchOffers(1, os);
    }
  }, [fetchOffers, os, ip]);

  useEffect(() => {
    if (page > 1 && ip) {
      fetchOffers(page, os);
    }
  }, [fetchOffers, page, os, ip]);

  // Scroll to load offers
  const handleScroll = useCallback(() => {
    const scrollHeight = document.documentElement.scrollHeight;
    const currentScroll =
      window.innerHeight + document.documentElement.scrollTop;

    if (
      currentScroll + 100 >= scrollHeight &&
      !isFetching &&
      page < totalPages
    ) {
      setPage((prevPage) => prevPage + 1);
    }
  }, [isFetching, page, totalPages]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <>
      {/* Show loading state on first fetch */}
      {isFetching && offers.length === 0 ? (
        <OfferwallLoading />
      ) : (
        <>
          {/* Show Offers if they exist */}
          {offers.length > 0 &&
            offers.map((item, index) => (
              <OfferCard key={item._id + "_" + index} offerDetails={item} />
            ))}

          {/* Show Error only if fetching is completed and no offers exist */}
          {!isFetching && offers.length === 0 && ip && (
            <OfferwallError
              error={`We couldn't find any offers for your profile.`}
            />
          )}
        </>
      )}

      {/* Show loading component when fetching new offers on scroll */}
      {isFetching && offers.length > 0 && (
        <div className="flex justify-center py-4">
          <OfferwallLoading />
        </div>
      )}

      {/* Offer Modal */}
      {isOfferModal && <OfferModal />}
    </>
  );
};

export default Offers;
