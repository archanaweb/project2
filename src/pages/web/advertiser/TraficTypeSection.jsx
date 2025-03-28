import CPESVG from "./common/icons/CPESVG"
import CPISVG from "./common/icons/CPISVG"
import CPCSVG from "./common/icons/CPCSVG"
import TraficTypeCard from "./common/TraficTypeCard"
import CPASVG from "./common/icons/CPASVG"


const traficTypes = [
    {
        id: 1,
        icon: <CPISVG />,
        header: {
            title: 'CPI',
            subtitle: 'Cost per Install',
            style: {
                bg: '#7F17FF',
                text: '#FFFFFF'
            }
        },
        body: {
            title: 'Accelerate user growth and optimize your return on investment.',
            text: 'Only pay for real app installs, measure campaign performance, and acquire high-value users who engage and convert. Unlock scalable, flexible advertising that drives results.'
        }
    },
    {
        id: 2,
        icon: <CPESVG />,
        header: {
            title: 'CPE',
            subtitle: 'Cost per engagement',
            style: {
                bg: '#FFB84D',
                text: '#0A1F59'
            }
        },
        body: {
            title: 'Take your advertising strategy to the next level.',
            text: 'Only pay for real app installs, measure campaign performance, and acquire high-value users who engage and convert. Unlock scalable, flexible advertising that drives results.'
        }
    },
    {
        id: 3,
        icon: <CPCSVG />,
        header: {
            title: 'CPC',
            subtitle: 'Cost per click',
            style: {
                bg: '#1AF9BE',
                text: '#000000'
            }
        },
        body: {
            title: 'Maximize your budget efficiency and boost engagement rates.',
            text: 'Only pay for actual clicks, ensuring targeted traffic to your website or landing page. Maximize ad impact and drive higher conversions.'
        }
    },
    {
        id: 4,
        icon: <CPASVG />,
        header: {
            title: 'CPA',
            subtitle: 'Cost per action',
            style: {
                bg: '#BD09FF',
                text: '#FFFFFF'
            }
        },
        body: {
            title: 'Drive tangible results.',
            text: 'Pay only for user actions like sign-ups, form submissions, or purchases. Gain full control over your ad spend while tracking and optimizing campaigns for your desired outcomes.'
        }
    }
]

const TraficTypeSection = () => {
  return (
    <div className="relative">
        <div className="w-[254px] h-[246px] rounded-full bg-gradient-to-r from-[#FF5300] to-[#FFB84D] blur-[130px] absolute top-[175px] -left-[175px] -z-[1]"></div>
        <div className="w-[218px] h-[218px] rounded-full bg-gradient-to-r from-[#FF5300] to-[#FFB84D] absolute -top-[80px] -left-[250px] -z-[1]"></div>
        <h3 className="text-[36px] text-[#000000] font-medium">Traffic types</h3>

        <div className="flex max-lg:flex-wrap gap-6 mt-8">
            {traficTypes.map((item) => {
                return (
                    <TraficTypeCard key={item.id + 'trafic_type'} item={item} />
                )
            })}
        </div>

        <div className="w-[254px] h-[246px] rounded-full bg-gradient-to-r from-[#FF5300] to-[#FFB84D] blur-[130px] absolute bottom-[0px] -right-[175px] -z-[1]"></div>
    </div>
  )
}

export default TraficTypeSection