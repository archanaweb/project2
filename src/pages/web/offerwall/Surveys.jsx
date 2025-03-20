import { useSelector } from "react-redux";
import { useGetSurveysMutation } from "../../../services/web/offerwall";
import { useCallback, useEffect, useState } from "react";
import { OfferwallLoading } from "./common/OfferwallLoading";
import SurveyCard from "./SurveyCard";
import SurveyModal from "./common/SurveyModal";
import { useSearchParams } from "react-router-dom";
import OfferwallError from "./common/OfferwallError";

const Surveys = () => {
  const { isSurveyModal, ip } = useSelector((store) => store.offerwall);
  const [getSurveys] = useGetSurveysMutation();

  const [page, setPage] = useState(1);
  const [surveys, setSurveys] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [totalPages, setTotalPages] = useState(0);

  const [searchParams] = useSearchParams();

  const pubId = searchParams.get('pubId'); 
  const appId = searchParams.get('appId'); 
  const sid = searchParams.get('SID'); 

  // Memoize the getSurvey function
  const fetchSurveys = useCallback(
    async (page) => {
      setIsFetching(true);
      try {
        const values = {uid: pubId, sid, ip: ip ?? '', page};
        if(appId){
          values.appId = appId;
        }
        const response = await getSurveys(values).unwrap();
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
        {/* Show loading state only on the first fetch */}
        {isFetching && surveys.length === 0 ? (
          <OfferwallLoading />
        ) : (
          <>
            {/* Show Offers if they exist */}
            {surveys.length > 0 &&
              surveys.map((item, index) => (
                <SurveyCard key={item._id + "_" + index} surveyDetails={item} />
              ))}
    
            {/* Show Error only if fetching is completed and no offers exist */}
            {!isFetching && surveys.length === 0 && ip && (
              <OfferwallError error={`We couldn't find any surveys for your profile.`} />
            )}
          </>
        )}

        {/* Show loading component when fetching new live surveys on scroll */}
        {isFetching && surveys.length > 0 && (
          <div className="flex justify-center py-4">
            <OfferwallLoading />
          </div>
        )}
    
        {/* Offer Modal */}
        {isSurveyModal && <SurveyModal />}
      </>
    );
};

export default Surveys;


