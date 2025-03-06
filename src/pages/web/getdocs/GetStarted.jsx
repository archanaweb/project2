import ContentHeading from "./common/ContentHeading"
import DetailHeading from "./common/DetailHeading"
import DetailParagraph from "./common/DetailParagraph"
import NextPrevBtns from "./common/NextPrevBtns"


const GetStarted = () => {
  return (
    <div>
        <ContentHeading text="Get Started" />

        <DetailHeading text="What is Opinion Universe?" />

        <DetailParagraph text="Opinion Universe leads in rewarded advertising, websites to monetize their user base through Incent or non incent ads with a professional touch." />

        <DetailHeading text="Usage Of Opinion Universe" />

        <DetailParagraph text="If your platform utilizes virtual currency like points, gems, or coins, we're equipped to boost your earnings. If your app is live on Google Play or the Apple App Store, count on us to drive new user acquisition and enhance your visibility." />

        <DetailHeading text="How Does it Work?" />

        <DetailParagraph text="Users are offered an opportunity to earn more virtual currency within your app or website. The user is then presented with a list of offers to earn virtual currency." />

        <div className="flex items-center gap-2 my-8 max-md:flex-wrap">
            <div className="w-[50%] max-md:w-full rounded-lg overflow-hidden">
                <img src="https://opinionuniverse.com/new_theme_assets/offerwall-assets/get-started-1.png" alt="offerwall_offer" className="w-100 object-cover"/>
            </div>
            <div className="w-[50%] max-md:w-full rounded-lg overflow-hidden">
                <img src="https://opinionuniverse.com/new_theme_assets/offerwall-assets/get-started-1.png" alt="offerwall_offer" className="w-100 object-cover"/>
            </div>
        </div>

        <DetailParagraph text="After completing a chosen offer, the publisher gets paid and the user receives their reward." />

        <NextPrevBtns />
    </div>
  )
}

export default GetStarted