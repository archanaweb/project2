
const ContactUsNew = () => {
  return (
    <div
      className={`p-8 max-sm:p-4 bg-white relative z-10 min-h-full overflow-x-hidden`}
    >
      <div className="w-[307px] h-[306px] rounded-full bg-[#FF5300] blur-[100px] fixed -left-[215px] -top-[145px] -z-[1]"></div>

      <div className="flex flex-wrap gap-16 max-sm:gap-4">
        <div
          className="flex-[1_1_500px] bg-no-repeat bg-cover p-8 max-sm:p-4 rounded-[20px] overflow-x-hidden flex flex-col relative z-10 min-h-screen max-sm:min-h-[70vh]"
          style={{
            backgroundImage: "url(./new-assets/contact-bg.png)",
          }}
        >
          <h2 className="text-white text-[36px] font-extrabold text-center">
            Contact Us
          </h2>

          <div className="flex flex-col gap-10 mt-8">
            <div className="flex items-center">
              <span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                className="size-7"
              >
                <path
                  d="M20 10.999H22C22 5.869 18.127 2 12.99 2V4C17.052 4 20 6.943 20 10.999Z"
                  fill="white"
                />
                <path
                  d="M13 7.99999C15.103 7.99999 16 8.89699 16 11H18C18 7.77499 16.225 5.99999 13 5.99999V7.99999ZM16.422 13.443C16.2299 13.2683 15.9774 13.1752 15.7178 13.1832C15.4583 13.1912 15.212 13.2998 15.031 13.486L12.638 15.947C12.062 15.837 10.904 15.476 9.71204 14.287C8.52004 13.094 8.15904 11.933 8.05204 11.361L10.511 8.96699C10.6975 8.78612 10.8062 8.53982 10.8142 8.2802C10.8222 8.02059 10.7289 7.76804 10.554 7.57599L6.85904 3.51299C6.68408 3.32035 6.44092 3.2035 6.18119 3.18725C5.92146 3.17101 5.66564 3.25665 5.46804 3.42599L3.29804 5.28699C3.12515 5.46051 3.02196 5.69145 3.00804 5.93599C2.99304 6.18599 2.70704 12.108 7.29904 16.702C11.305 20.707 16.323 21 17.705 21C17.907 21 18.031 20.994 18.064 20.992C18.3086 20.9783 18.5394 20.8747 18.712 20.701L20.572 18.53C20.7415 18.3325 20.8273 18.0768 20.8113 17.817C20.7952 17.5573 20.6785 17.3141 20.486 17.139L16.422 13.443Z"
                  fill="white"
                />
              </svg>
              </span>
              <span className="text-sm font-semibold text-white ml-6">
                +916202427341
              </span>
            </div>
            <div className="flex items-center">
                <span>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    className="size-7"
                >
                    <path
                    d="M22 4H2V20H22V4ZM20 8L12 13L4 8V6L12 11L20 6V8Z"
                    fill="white"
                    />
                </svg>
                </span>
              <span className="text-sm font-semibold text-white ml-6">
                support@opinionuniverse.com
              </span>
            </div>
            <div className="flex items-center">
                <span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        className="size-7"
                    >
                        <path
                        d="M12 1.5C9.81276 1.50258 7.71584 2.3726 6.16923 3.91922C4.62261 5.46584 3.75259 7.56276 3.75001 9.75C3.74739 11.5374 4.33124 13.2763 5.41201 14.7C5.41201 14.7 5.63701 14.9963 5.67376 15.039L12 22.5L18.3293 15.0353C18.3623 14.9955 18.588 14.7 18.588 14.7L18.5888 14.6978C19.669 13.2747 20.2526 11.5366 20.25 9.75C20.2474 7.56276 19.3774 5.46584 17.8308 3.91922C16.2842 2.3726 14.1873 1.50258 12 1.5ZM12 12.75C11.4067 12.75 10.8266 12.5741 10.3333 12.2444C9.83995 11.9148 9.45543 11.4462 9.22837 10.8981C9.00131 10.3499 8.9419 9.74667 9.05765 9.16473C9.17341 8.58279 9.45913 8.04824 9.87869 7.62868C10.2982 7.20912 10.8328 6.9234 11.4147 6.80764C11.9967 6.69189 12.5999 6.7513 13.1481 6.97836C13.6962 7.20542 14.1648 7.58994 14.4944 8.08329C14.8241 8.57664 15 9.15666 15 9.75C14.999 10.5453 14.6826 11.3078 14.1202 11.8702C13.5578 12.4326 12.7954 12.749 12 12.75Z"
                        fill="white"
                        />
                    </svg>

                </span>
              <span className="text-sm font-semibold text-white ml-6 max-w-sm">
                275, Ground Floor, Westend Marg, Saidulajab, Saiyad Ul Ajaib
                Extension, Saket, New Delhi, Delhi 110030
              </span>
            </div>
          </div>

          <div className="w-[138px] h-[138px] max-sm:w-[50px] max-sm:h-[50px] rounded-full bg-[#FFBFA0] absolute bottom-[100px] right-[115px] max-sm:bottom-[40px] max-sm:right-[60px] -z-[1]"></div>
          <div className="w-[200px] h-[200px] max-sm:w-[80px] max-sm:h-[80px] rounded-full bg-[#FF854A] absolute bottom-[10px] right-[38px] max-sm:bottom-[5px] max-sm:right-[14px] -z-[9]"></div>
        </div>

        <div className="flex-[1_1_500px] my-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col">
              <label
                htmlFor="you_are"
                className="text-sm text-black font-medium mb-1"
              >
                You Are
              </label>
              <select className="h-[50px] rounded-lg bg-[#FFD8C2] border-0 outline-none pr-2 ps-4 text-sm">
                <option value="advertiser">I am advertiser</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="first_name"
                className="text-sm text-black font-medium mb-1"
              >
                First name
              </label>
              <input
                type="text"
                className="h-[50px] rounded-lg bg-[#FFD8C2] border-0 outline-none pr-2 ps-4 text-sm"
              />
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="first_name"
                className="text-sm text-black font-medium mb-1"
              >
                Your Email
              </label>
              <input
                type="email"
                className="h-[50px] rounded-lg bg-[#FFD8C2] border-0 outline-none pr-2 ps-4 text-sm"
              />
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="first_name"
                className="text-sm text-black font-medium mb-1"
              >
                Subject
              </label>
              <input
                type="text"
                className="h-[50px] rounded-lg bg-[#FFD8C2] border-0 outline-none pr-2 ps-4 text-sm"
              />
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="first_name"
                className="text-sm text-black font-medium mb-1"
              >
                Your Message
              </label>
              <textarea
                rows="8"
                className="rounded-lg bg-[#FFD8C2] border-0 outline-none p-2 ps-4 text-sm resize-none"
              ></textarea>
            </div>

            <button
            type="button"
            className="h-[50px] w-full rounded-full text-white text-[20px] font-semibold bg-[#FF5300] hover:drop-shadow-[0px_4px_15px_0px_#FF8036] border-1 border-[#FFF8F8] shadow-[0px_4px_15px_0px_#FF8036]"
          >
            Send Message
          </button>
          </div>
        </div>
      </div>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="930"
        height="323"
        viewBox="0 0 930 323"
        fill="none"
        className="fixed -bottom-[50px] left-1/2 -translate-x-1/2"
      >
        <g opacity="0.4" filter="url(#filter0_f_19_6)">
          <path
            d="M730 386.5C730 517.668 664.857 624 584.5 624C504.143 624 200 588.668 200 457.5C200 326.332 513.643 200 594 200C674.357 200 730 255.332 730 386.5Z"
            fill="#FF5300"
          />
        </g>
        <defs>
          <filter
            id="filter0_f_19_6"
            x="0"
            y="0"
            width="930"
            height="824"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="100"
              result="effect1_foregroundBlur_19_6"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
};

export default ContactUsNew;
