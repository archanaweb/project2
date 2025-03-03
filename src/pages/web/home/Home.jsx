import AboutUsSection from "./AboutUsSection"
import AdvertiserSection from "./AdvertiserSection"
import HeroSection from "./HeroSection"
import PublisherSection from "./PublisherSection"
import ReliedSection from "./ReliedSection"
import TrackingSection from "./TrackingSection"
import WorkSection from "./WorkSection"

const Home = () => {
  return (
    <main className="flex flex-col gap-[6rem] mx-auto p-[1rem_5rem_5rem_5rem] overflow-hidden relative shadow-[0_0_240px_#FF530010] bg-transparent w-full max-mlg:py-8 max-mlg:px-4 max-mlg:gap-4">
        <div className="backDrop"></div>

        <HeroSection/>

        <WorkSection />

        <ReliedSection />

        <PublisherSection />

        <AdvertiserSection />

        <AboutUsSection />

        <TrackingSection />
    </main>
  )
}

export default Home