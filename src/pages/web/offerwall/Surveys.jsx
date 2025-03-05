import { useSelector } from "react-redux";
import { useGetSurveysMutation } from "../../../services/web/offerwall";
import { useCallback, useEffect, useState } from "react";
import { OfferwallLoading } from "./common/OfferwallLoading";
import SurveyCard from "./SurveyCard";
import SurveyModal from "./common/SurveyModal";

const Surveys = () => {
  const { isSurveyModal } = useSelector((store) => store.offerwall);
  const [getSurveys] = useGetSurveysMutation();

  const [page, setPage] = useState(1);
  const [surveys, setSurveys] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  // Memoize the getSurvey function
  const fetchSurveys = useCallback(
    async (page) => {
      setIsFetching(true);
      try {
        const response = await getSurveys({
          uid: "66b22ec15c9428bcfb18ddfb",
          sid: "bilal",
          // ip: "182.191.48.99",
          // type: "All",
          page,
        }).unwrap();
        setSurveys((prevOffers) => [...prevOffers, ...response.data?.offers]);
        setTotalPages(response?.data.totalPages);
      } catch (error) {
        console.error("Error fetching Surveys:", error);
      } finally {
        setIsFetching(false);
      }
    },
    [getSurveys]
  );

  useEffect(() => {
    fetchSurveys(page);
  }, [fetchSurveys, page]);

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
      {surveys?.map((item, index) => {
        return <SurveyCard key={item._id + "_" + index} surveyDetails={item} />;
      })}

      {/* Offerwall Loading */}
      {isFetching && <OfferwallLoading />}

      {/* Offer Modal */}
      {isSurveyModal && <SurveyModal />}
    </>
  );
};

export default Surveys;


