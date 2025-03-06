import Button from "../../../components/admin/Button";
import TableHeading from "../../../components/admin/TableHeading";
import SettingSVG from "../../../components/icons/SettingSVG";
import UnlockSVG from "../../../components/icons/UnlockSVG";

const SiteConfigurations = () => {
  return (
    <div className="bg-white w-full shadow-[0_4px_60px_0_#eeeeee80] rounded-lg p-4 mb-12">
      <div className="flex justify-between items-center w-full">
        <TableHeading
          icon={<SettingSVG />}
          iconClr="#FF5300"
          headingText="Site Configurations"
        />
        <Button
          type="button"
          variant="dark"
          text="Change Admin Password"
          icon={<UnlockSVG color="#ffffff" />}
        />
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-4 md:px-12 px-0 mt-8">
        <div>
          <label
            htmlFor="site_name"
            className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
          >
            Site Name
          </label>
          <input
            type="text"
            name="site_name"
            id="site_name"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder="Opinionuniverse"
          />
          <small className="text-[13px] text-[#D8D8D8] font-semibold">
            (Only Letters, Numbers, Hyphen(-) & underscore(_) dont use Spaces.
            e.g: CPANetwork)
          </small>
        </div>
        <div>
          <label
            htmlFor="site_url"
            className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
          >
            SITE URL
          </label>
          <input
            type="text"
            name="site_url"
            id="site_url"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder="https://opinionuniverse.com"
          />
          <small className="text-[13px] text-[#D8D8D8] font-semibold">
            Website url including http:// and end trailing slash like
            http://www.yoursite.com/
          </small>
        </div>
        <div>
          <label
            htmlFor="site_description"
            className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
          >
            SITE DESCRIPTION
          </label>
          <input
            type="text"
            name="site_description"
            id="site_description"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder="OpinionUniverse"
          />
        </div>
        <div>
          <label
            htmlFor="site_keywords"
            className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
          >
            SITE KEYWORDS
          </label>
          <input
            type="text"
            name="site_keywords"
            id="site_keywords"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder="OpinionUniverse,Opinion Universe, adgate,adgatemedia,"
          />
          <small className="text-[13px] text-[#D8D8D8] font-semibold">
            (separated by commer i.e word1, word2, word3)
          </small>
        </div>
        <div>
          <label
            htmlFor="notification_email"
            className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
          >
            NOTIFICATION EMAIL
          </label>
          <input
            type="text"
            name="notification_email"
            id="notification_email"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder="support@opinionuniverse.com"
          />
          <small className="text-[13px] text-[#D8D8D8] font-semibold">
            (this would be used for all notification send to users)
          </small>
        </div>
        <div>
          <label
            htmlFor="admin_email"
            className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
          >
            ADMIN EMAIL
          </label>
          <input
            type="text"
            name="admin_email"
            id="admin_email"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder="support@opinionuniverse.com"
          />
          <small className="text-[13px] text-[#D8D8D8] font-semibold">
            (this would be used to send message to Admin)
          </small>
        </div>
      </div>
      <div className="flex gap-4 w-full md:px-12 px-0 my-4">
        <input
          type="checkbox"
          name="admin_email"
          id="admin_email"
          className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB]  px-4"
          placeholder="support@opinionuniverse.com"
        />
        <label
          htmlFor="admin_email"
          className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
        >
          SIGNUPS AUTO APPROVE
        </label>
        <small className="text-[13px] text-[#D8D8D8] font-semibold block">
          (if you uncheck this option, you will need to approve user accounts
          manually)
        </small>
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-4 md:px-12 px-0">
        <div>
          <label
            htmlFor="min_cashout_limit"
            className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
          >
            MINIMUM CASHOUT LIMIT
          </label>
          <input
            type="text"
            name="min_cashout_limit"
            id="min_cashout_limit"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder="50"
          />
        </div>
        <div>
          <label
            htmlFor="offer_payout_rate"
            className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
          >
            OFFER PAYOUT RATE
          </label>
          <input
            type="text"
            name="offer_payout_rate"
            id="offer_payout_rate"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder="70"
          />
          <small className="text-[13px] text-[#D8D8D8] font-semibold">
          (How much % user will earn from each lead)
          </small>
        </div>
        <div>
          <label
            htmlFor="referal_rate"
            className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
          >
            REFERRAL RATE
          </label>
          <input
            type="text"
            name="referal_rate"
            id="referal_rate"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder="0"
          />
          <small className="text-[13px] text-[#D8D8D8] font-semibold">
          (How much % user will earn from each referral)
          </small>
        </div>
        <div>
          <label
            htmlFor="payment_cycle"
            className="uppercase text-sm font-bold text-[#BBBBBB] mb-2 block"
          >
            Default Payment Cycle
          </label>
          <input
            type="text"
            name="payment_cycle"
            id="payment_cycle"
            className="bg-[#FBFBFB] border border-[#E1E1E1] outline-none text-sm placeholder:text-[#BBBBBB] w-full h-[35px] rounded-full px-4"
            placeholder="Net-30"
          />
        </div>
      </div>
    </div>
  );
};

export default SiteConfigurations;
