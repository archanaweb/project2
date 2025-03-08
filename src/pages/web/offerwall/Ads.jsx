import { useSelector } from "react-redux";
import { useGetAdsMutation } from "../../../services/web/offerwall";
import { useCallback, useEffect, useState } from "react";
import { OfferwallLoading } from "./common/OfferwallLoading";
import AdModal from "./common/AdModal";
import AdCard from "./common/AdCard";
import { useSearchParams } from "react-router-dom";
import GetIP from "../../../hooks/get-ip";
import OfferwallError from "./common/OfferwallError";

const Ads = () => {
  const { isAdsModal } = useSelector((store) => store.offerwall);
  const [getAds] = useGetAdsMutation();
  const [page, setPage] = useState(1);
  const [ads, setAds] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  const [searchParams] = useSearchParams();
  const pubId = searchParams.get('pubId');
  const sid = searchParams.get('SID');
  const ip = GetIP();

  const fetchAds = useCallback(
    async (page) => {
      setIsFetching(true);
      try {
        const response = await getAds({
          uid: pubId,
          sid,
          ip,
          // type: "All",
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
      {ads?.map((item, index) => {
        return <AdCard key={item._id + "_" + index} adDetails={item} />;
      })}

      {
        ads.length == 0 && (
          <OfferwallError error={`We could'nt find a ads for your profile.`} />
        )
      }

      {/* Offerwall Loading */}
      {isFetching && <OfferwallLoading />}
      {/* Ad Modal */}
      {isAdsModal && <AdModal />}
    </>
  );
};

export default Ads;
