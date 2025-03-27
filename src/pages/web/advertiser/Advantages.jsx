import ExpertiseSVG from "../../../components/icons/ExpertiseSVG";
import FruadToolSVG from "../../../components/icons/FruadToolSVG";
import TraficAndUserSVG from "../../../components/icons/TraficAndUserSVG";
import AdvantageCard from "./common/AdvantageCard";

const advantages = [
    {
        id: 1,
        img: <TraficAndUserSVG />,
        title: 'Direct Traffic and Loyal Users',
        subtitle: 'Harness the power of our premium direct traffic and gain a steady stream of loyal users for your business!',
        text: 'Experience the advantage of building a dedicated community of loyal users who are genuinely interested in your brand, products, and services, and establish a strong foundation for long-term success.'
    },
    {
        id: 2,
        img: <ExpertiseSVG />,
        title: 'Expertise',
        subtitle: 'With a decade of expertise, we’ll take your advertising strategy to the next level!',
        text: 'Backed by deep industry expertise and a proven history of success, our experienced team delivers unparalleled skills and strategic insights.'
    },
    {
        id: 2,
        img: <FruadToolSVG />,
        title: 'Advanced Anti Fraud Tool',
        subtitle: 'Protect Your Business From Fraud And chargebacks with our advanced anti-fraud tools.',
        text: `With years of experience, we've earned a solid reputation for providing top-quality traffic while keeping chargeback rates low. Partner with us for dependable results and complete peace of mind.`
    }
]

const Advantages = () => {
  return (
    <div className="relative">
      {/* bg blur box */}
      <div className="w-[254px] h-[246px] rounded-full bg-gradient-to-r from-[#FF5300] to-[#FFB84D] blur-[130px] absolute -top-[200px] -left-[100px] -z-[1]"></div>


      <h3 className="text-[36px] text-[#000000] font-medium">Advantages</h3>

      <div className="flex max-lg:flex-wrap gap-20 mt-8">
        {
            advantages.map((item) =>  {
                return (
                    <AdvantageCard key={item.id} item={item} />
                )
            })
        }
      </div>


      {/* bg blur box */}
      <div className="w-[254px] h-[246px] rounded-full bg-gradient-to-r from-[#FF5300] to-[#FFB84D] blur-[130px] absolute -bottom-[200px] -right-[100px] -z-[1]"></div>
    </div>
  );
};

export default Advantages;

