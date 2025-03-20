import { useSelector } from "react-redux";
import { useGetAdsMutation } from "../../../services/web/offerwall";
import { useCallback, useEffect, useState } from "react";
import { OfferwallLoading } from "./common/OfferwallLoading";
import AdModal from "./common/AdModal";
import AdCard from "./common/AdCard";
import { useSearchParams } from "react-router-dom";
import OfferwallError from "./common/OfferwallError";

const Ads = () => {
  const { isAdsModal, ip } = useSelector((store) => store.offerwall);
  const [getAds] = useGetAdsMutation();
  const [page, setPage] = useState(1);
  const [ads, setAds] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  const [searchParams] = useSearchParams();
  const pubId = searchParams.get('pubId');
  const sid = searchParams.get('SID');

  const fetchAds = useCallback(
    async (page) => {
      setIsFetching(true);
      try {
        const response = await getAds({
          uid: pubId,
          sid,
          ip,
          page,
        }).unwrap();
        setAds((prevOffers) => [...prevOffers, ...response.data?.offers]);
        setTotalPages(response?.data.totalPages);
      } catch (error) {
        console.error("Error fetching Ads:", error);
      } finally {
        setIsFetching(false);
      }
    },
    [getAds]
  );

  useEffect(() => {
    fetchAds(page);
  }, [fetchAds, page]);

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
        {/* Show loading state only on the first fetch */}
        {isFetching && ads.length === 0 ? (
          <OfferwallLoading />
        ) : (
          <>
            {/* Show Offers if they exist */}
            {ads.length > 0 &&
              ads.map((item, index) => (
                <AdCard key={item._id + "_" + index} adDetails={item} />
              ))}
    
            {/* Show Error only if fetching is completed and no offers exist */}
            {!isFetching && ads.length === 0 && ip && (
              <OfferwallError error={`We couldn't find any ads for your profile.`} />
            )}
          </>
        )}

        {/* Show loading component when fetching new live surveys on scroll */}
        {isFetching && ads.length > 0 && (
          <div className="flex justify-center py-4">
            <OfferwallLoading />
          </div>
        )}
    
        {/* Offer Modal */}
        {isAdsModal && <AdModal />}
      </>
    );
};

export default Ads;
