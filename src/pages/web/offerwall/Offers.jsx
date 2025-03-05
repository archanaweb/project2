import { useSelector } from "react-redux";
import { useGetOffersMutation } from "../../../services/web/offerwall";
import { useCallback, useEffect, useState } from "react";
import OfferCard from "./OfferCard";
import OfferModal from "./common/OfferModal";
import { OfferwallLoading } from "./common/OfferwallLoading";

const Offers = () => {
  const { isOfferModal } = useSelector((store) => store.offerwall);
  const [getOffers] = useGetOffersMutation();

  const [page, setPage] = useState(1);
  const [offers, setOffers] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  // Memoize the getOffers function
  const fetchOffers = useCallback(
    async (page) => {
      setIsFetching(true);
      try {
        const response = await getOffers({
          uid: "66b22ec15c9428bcfb18ddfb",
          sid: "bilal",
          // ip: "182.191.48.99",
          // type: "All",
          page,
        }).unwrap();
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
    fetchOffers(page);
  }, [fetchOffers, page]);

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


