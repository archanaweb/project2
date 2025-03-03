import { useSelector } from 'react-redux';
const AccountInformation = () => {
  const {userData: accountDetails} = useSelector((store) => store.publisherUserData); 

  return (
    <div className="grid md:grid-cols-2 grid-cols-1 gap-y-4 gap-x-12 mb-6">
      {/* First Name */}
      <div className="">
        <label htmlFor="firstname" className="text-[14px] font-bold">First Name</label>
        <input
          type="text"
          id="firstname"
          name="firstname"
          placeholder="John"
          disabled={true}
          value={accountDetails.user?.firstname ?? ''}
          className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
        />
      </div>

      {/* Last Name */}
      <div className="">
        <label htmlFor="lastname" className="text-[14px] font-bold">Last Name</label>
        <input
          type="text"
          id="lastname"
          name="lastname"
          placeholder="Doe"
          disabled={true}
          value={accountDetails.user?.lastname ?? ''}
          className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
        />
      </div>

      {/* Email */}
      <div className="">
        <label htmlFor="email" className="text-[14px] font-bold">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="example@gmail.com"
          disabled={true}
          value={accountDetails.user?.email_address ?? ''}
          className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
        />
      </div>

      {/* Website */}
      <div className="">
        <label htmlFor="website" className="text-[14px] font-bold">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          disabled={true}
          value={accountDetails.user?.website ?? ''}
          placeholder="www.opinionuniverse.com"
          className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
        />
      </div>

      {/* Instant Messenger */}
      <div className="">
        <label htmlFor="hearby" className="text-[14px] font-bold">Instant Messenger (Skype, WhatsApp, etc)</label>
        <input
          type="text"
          id="hearby"
          name="hearby"
          disabled={true}
          value={accountDetails.user?.hearby ?? ''}
          placeholder="Skype Id"
          className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
        />
      </div>

      {/* Country */}
      <div className="">
        <label htmlFor="country" className="text-[14px] font-bold">Country</label>
        <input
          type="text"
          id="country"
          name="country"
          placeholder="India"
          disabled={true}
          value={accountDetails.user?.country ?? ''}
          className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
        />
      </div>

      {/* State */}
      <div className="">
        <label htmlFor="state" className="text-[14px] font-bold">State</label>
        <input
          type="text"
          id="state"
          name="state"
          placeholder="Uttar Pradesh"
          disabled={true}
          value={accountDetails.user?.state ?? ''}
          className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
        />
      </div>

      {/* ZIP and City */}
      <div className="grid md:grid-cols-2 grid-cols-1 gap-x-6 gap-y-4">
        <div className="">
          <label htmlFor="zip" className="text-[14px] font-bold">ZIP Code</label>
          <input
            type="text"
            id="zip"
            name="zip"
            placeholder="52250"
            disabled={true}
            value={accountDetails.user?.zip ?? ''}
            className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
          />
        </div>
        <div className="">
          <label htmlFor="city" className="text-[14px] font-bold">City</label>
          <input
            type="text"
            id="city"
            name="city"
            placeholder="Haryana"
            disabled={true}
            value={accountDetails.user?.city ?? ''}
            className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
          />
        </div>
      </div>

      {/* Address */}
      <div className="">
        <label htmlFor="address" className="text-[14px] font-bold">Street Address</label>
        <input
          type="text"
          id="address"
          name="address"
          placeholder="Street # 12, Main Sui Gas Road"
          disabled={true}
          value={accountDetails.user?.address ?? ''}
          className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
        />
      </div>

      {/* Promotional Method */}
      <div className="">
        <label htmlFor="promotional_methods" className="text-[14px] font-bold">Promotional Method</label>
        <input
          type="text"
          id="promotional_methods"
          name="promotional_methods"
          placeholder="All"
          disabled={true}
          value={accountDetails.user?.promotional_methods ?? ''}
          className="mt-1 border border-[#E1E1E1] rounded-full w-full h-[35px] px-4 text-sm focus:outline-[#ff5300]"
        />
      </div>
    </div>
  );
};

export default AccountInformation;
