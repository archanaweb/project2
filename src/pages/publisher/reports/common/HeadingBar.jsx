import { useEffect, useState } from "react";
import DateRangeSelector from "../../../../components/publisher/DateRangeSelector";
import moment from "moment";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useSearchReportMutation } from "../../../../services/publisher/report-common";
import { useDispatch, useSelector } from "react-redux";
import { setReports, setResponseData } from "../../../../features/publisher/report-common";
import { adConversionReportValidationSchema, clickReportValidationSchema, conversionReportValidationSchema, dailyReportValidationSchema, reversalReportValidationSchema, postbackReportValidationSchema } from "./validationSchema";
import { useExportDailyReportsMutation } from "../../../../services/publisher/daily-reports";
import { useExportConversionReportsMutation } from "../../../../services/publisher/conversion-reports";
import { useExportReversalReportsMutation } from "../../../../services/publisher/reversal-reports";
import { useExportPostbackReportsMutation } from "../../../../services/publisher/postback-reports";
import Loading from "../../../../components/Loading";

const clickOptions = ["Completed", "Reversed", "Pending"];




const HeadingBar = ({ tab, exportBtn, calenderSearch }) => {
  const {selectedApp} = useSelector((store) => store.publisherAppChanger);
  const [searchReport, {isLoading: isSearchReportLoading}] = useSearchReportMutation();
  const [exportDailyReports, {isLoading: isExportDailyReportLoading}] = useExportDailyReportsMutation();
  const [exportConversionReports, {isLoading: isExportConversionReportLoading}] = useExportConversionReportsMutation();
  const [exportReversalReports, {isLoading: isExportReversalReportLoading}] = useExportReversalReportsMutation();
  const [exportPostbackReports, {isLoading: isExportPostbackReportLoading}] = useExportPostbackReportsMutation();

  const dispatch = useDispatch();

  const [heading, setHeading] = useState("");
  const [isClickDropdownOpen, setIsClickDropdownOpen] = useState(false);

  const [show, setShow] = useState(false);
  const [range, setRange] = useState({
      startDate: new Date(new Date().setDate(new Date().getDate() - 7)),
      endDate: new Date(),
      key: "selection",
  });

  const [selectedOption, setSelectedOption] = useState('Completed');

  const handleSelect = (ranges) => {
    const selectedRange = ranges.selection;
    setRange(selectedRange);

    if (
      moment(selectedRange.startDate).format("MM/DD/YYYY") !==
      moment(selectedRange.endDate).format("MM/DD/YYYY")
    ) {
      setShow(false); 
    }
  };

  // console.log('tab: ', tab, 'exportBtn: ', exportBtn, 'calenderSearch: ', calenderSearch);

  useEffect(() => {
    setHeading(
      tab
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    );

    switch (tab) {
      case "daily-reports":
        setRange({
          startDate: new Date(new Date().setDate(new Date().getDate() - 37)),
          endDate: new Date(),
          key: "selection",
        });
        break;
      case "conversion-reports":
        setRange({
          startDate: new Date(new Date().setDate(new Date().getDate() - 7)),
          endDate: new Date(),
          key: "selection",
        });
        break;
      // case "ads-conversion-reports":
      //   setInitialValues((prevValues) => ({
      //     ...prevValues, 
      //     tab: 'ad-conversion',
      //     start_date: range && moment(range.startDate).format('YYYY-MM-D'),
      //     end_date : range && moment(range.endDate).format('YYYY-MM-D')
      //   }));
      //   setValidationSchema(adConversionReportValidationSchema);
      //   break;
      // case "reversal-reports":
      //   setInitialValues((prevValues) => ({
      //     ...prevValues, 
      //     tab: 'reversal',
      //     start_date: range && moment(range.startDate).format('YYYY-MM-D'),
      //     end_date : range && moment(range.endDate).format('YYYY-MM-D')
      //   }));
      //   setValidationSchema(reversalReportValidationSchema);
      //   break;
      // case "click-reports":
      //   setInitialValues((prevValues) => ({
      //     ...prevValues, 
      //     tab: 'reversal',
      //     start_date: range && moment(range.startDate).format('YYYY-MM-D'),
      //     end_date : range && moment(range.endDate).format('YYYY-MM-D'),
      //     status: selectedOption === 'Completed' ? 1 : selectedOption === 'Reversed' ? 2 : 0,
      //   }));
      //   setValidationSchema(clickReportValidationSchema);
      //   break;
      // case "postback-reports":
      //   setExportBtn(true);
      //   setCalenderSearch(true);
      //   break;
      // case "user-questionnaire-reports":
      //   setExportBtn(false);
      //   setCalenderSearch(false);
      //   break;
      // default:
      //   setExportBtn(false);
        // break;
    }


    handleFormikForTab(tab);
  }, [tab]);

  const handleFormikForTab = tab => {
    switch (tab) {
      case "daily-reports":
        setInitialValues((prevValues) => ({
          ...prevValues, 
          tab: 'daily',
          start_date: range && moment(range.startDate).format('YYYY-MM-DD'),
          end_date : range && moment(range.endDate).format('YYYY-MM-DD')
        }));
        setValidationSchema(dailyReportValidationSchema);
        break;
      case "conversion-reports":
        setInitialValues((prevValues) => ({
          ...prevValues, 
          tab: 'conversion',
          start_date: range && moment(range.startDate).format('YYYY-MM-D'),
          end_date : range && moment(range.endDate).format('YYYY-MM-D')
        }));
        setValidationSchema(conversionReportValidationSchema);
        break;
      case "ads-conversion-reports":
        setInitialValues((prevValues) => ({
          ...prevValues, 
          tab: 'ad-conversion',
          start_date: range && moment(range.startDate).format('YYYY-MM-D'),
          end_date : range && moment(range.endDate).format('YYYY-MM-D')
        }));
        setValidationSchema(adConversionReportValidationSchema);
        break;
      case "reversal-reports":
        setInitialValues((prevValues) => ({
          ...prevValues, 
          tab: 'reversal',
          start_date: range && moment(range.startDate).format('YYYY-MM-D'),
          end_date : range && moment(range.endDate).format('YYYY-MM-D')
        }));
        setValidationSchema(reversalReportValidationSchema);
        break;
      case "click-reports":
        setInitialValues((prevValues) => ({
          ...prevValues, 
          tab: 'reversal',
          start_date: range && moment(range.startDate).format('YYYY-MM-D'),
          end_date : range && moment(range.endDate).format('YYYY-MM-D'),
          status: selectedOption === 'Completed' ? 1 : selectedOption === 'Reversed' ? 2 : 0,
        }));
        setValidationSchema(clickReportValidationSchema);
        break;
      case "postback-reports":
        setInitialValues((prevValues) => ({
          ...prevValues, 
          tab: 'postback',
          start_date: range && moment(range.startDate).format('YYYY-MM-D'),
          end_date : range && moment(range.endDate).format('YYYY-MM-D'),
        }));
        setValidationSchema(postbackReportValidationSchema);
        break;
      // case "user-questionnaire-reports":
      //   setExportBtn(false);
      //   setCalenderSearch(false);
      //   break;
      // default:
      //   setExportBtn(false);
        // break;
    }
    
  }

  const [initialValues, setInitialValues] = useState({});

  const [validationSchema, setValidationSchema] = useState(Yup.object().shape({}));

  const handleReportSearch = async(values, {setSubmitting}) => {
    setSubmitting(true);
    try {
      values.app_id = selectedApp?._id ?? '';
      const response = await searchReport(values).unwrap();
      console.log('response: ', response);
      dispatch(setResponseData(response));
      dispatch(setReports(response.data.reports));
      // toast.success(response.message);
    } catch (error) {
      console.log('error: ', error.data.message);
      toast.error(error.data.message);
    } finally {
      setSubmitting(false);
    }
  }

  const handleExportReport = async () => {
    try {
      switch (tab) {
        case "daily-reports":
          dailyExport();
          break;
        case "conversion-reports":
          conversionExport();
          break;
        case "reversal-reports":
          reversalExport();
          break;
        case "postback-reports":
          postbackExport();
          break;
        default:
          toast.error("Invalid report type selected");
          break;
      }
    } catch (error) {
      console.error('Error exporting report:', error);
      toast.error('Failed to export report. Please try again.');
    }
  };

  const dailyExport = async() => {
    if (range) {
      const values = {
        start_date: moment(range.startDate).format('YYYY-MM-DD'),
        end_date: moment(range.endDate).format('YYYY-MM-DD'),
        app_id: selectedApp?._id ?? ''
      };

      let response = await exportDailyReports(values).unwrap();
      console.log('response: ', response);

      if (response.code === 200 && response.data) {
        // toast.success(response.message);

        const link = document.createElement('a');
        link.href = response.data; 
        link.download = response.data.split('/').pop();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        toast.error('Failed to download the file.');
      }
    } else {
      toast.error("Date range is not selected");
    }
  }

  const conversionExport = async() => {
    if (range) {
      const values = {
        start_date: moment(range.startDate).format('YYYY-MM-DD'),
        end_date: moment(range.endDate).format('YYYY-MM-DD'),
        app_id: selectedApp?._id ?? ''
      };

      let response = await exportConversionReports(values).unwrap();
      console.log('response: ', response);

      if (response.code === 200 && response.data) {
        // toast.success(response.message);

        const link = document.createElement('a');
        link.href = response.data; 
        link.download = response.data.split('/').pop();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        toast.error('Failed to download the file.');
      }
    } else {
      toast.error("Date range is not selected");
    }
  }

  const reversalExport = async() => {
    if (range) {
      const values = {
        start_date: moment(range.startDate).format('YYYY-MM-DD'),
        end_date: moment(range.endDate).format('YYYY-MM-DD'),
        app_id: selectedApp?._id ?? ''
      };

      let response = await exportReversalReports(values).unwrap();
      console.log('response: ', response);

      if (response.code === 200 && response.data) {
        // toast.success(response.message);

        const link = document.createElement('a');
        link.href = response.data; 
        link.download = response.data.split('/').pop();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        toast.error('Failed to download the file.');
      }
    } else {
      toast.error("Date range is not selected");
    }
  }

  const postbackExport = async() => {
    if (range) {
      const values = {
        start_date: moment(range.startDate).format('YYYY-MM-DD'),
        end_date: moment(range.endDate).format('YYYY-MM-DD'),
        app_id: selectedApp?._id ?? ''
      };

      let response = await exportPostbackReports(values).unwrap();
      console.log('response: ', response);

      if (response.code === 200 && response.data) {
        // toast.success(response.message);

        const link = document.createElement('a');
        link.href = response.data; 
        link.download = response.data.split('/').pop();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        toast.error('Failed to download the file.');
      }
    } else {
      toast.error("Date range is not selected");
    }
  }
  
  if(isSearchReportLoading || isExportPostbackReportLoading || isExportReversalReportLoading || isExportConversionReportLoading || isExportDailyReportLoading){
    return <Loading />
  }


  return (
    <div className="flex items-center justify-between flex-wrap gap-4">
      <h4 className="text-[15px] font-semibold leading-[23px] text-left m-0 text-[#302d43]">
        {heading}
      </h4>

      <Formik
        enableReinitialize={true}
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleReportSearch}
      >
        {({isSubmitting, setFieldValue}) => {
          return (
            <Form>
              <div className="flex items-center sm:flex-nowrap flex-wrap gap-4">
                {exportBtn && (
                  <button type="button" className="no-underline bg-[#FFE8DC] border-2 border-[#FF5300] h-[35px] flex items-center justify-between gap-[8px] min-w-[120px] px-[14px] rounded-[56px] font-medium text-[14px] leading-[17.07px] text-left text-[#FF5300] transition-all duration-300 ease-in-out outline-none" onClick={handleExportReport}>
                    <span>Export</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="19"
                      height="18"
                      viewBox="0 0 19 18"
                      fill="none"
                    >
                      <path
                        d="M9.0652 8.50373V17.0037M9.0652 17.0037L12.0652 14.0037M9.0652 17.0037L6.0652 14.0037M5.0652 4.03973C5.8135 4.14673 6.5067 4.49421 7.0402 5.02973M14.5652 11.0037C16.0842 11.0037 17.0652 9.77273 17.0652 8.25373C17.0651 7.65234 16.868 7.06756 16.5039 6.58893C16.1397 6.11031 15.6288 5.76424 15.0492 5.60373C14.96 4.48218 14.4952 3.42349 13.7299 2.59882C12.9646 1.77414 11.9435 1.23169 10.8317 1.05915C9.71993 0.886616 8.58246 1.09408 7.60319 1.64802C6.62392 2.20195 5.8601 3.06996 5.4352 4.11173C4.54063 3.86375 3.58418 3.9813 2.77628 4.43851C1.96837 4.89572 1.37518 5.65515 1.1272 6.54972C0.879224 7.4443 0.996772 8.40074 1.45399 9.20865C1.9112 10.0166 2.67063 10.6097 3.5652 10.8577"
                        stroke="#FF5300"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </button>
                )}

                {tab === "click-reports" && (
                  <div>
                    <div className="relative min-w-full md:min-w-[138px]">
                      <button
                        type="button"
                        className="relative min-w-full cursor-default rounded-full bg-white py-1.5 pl-3 pr-10 text-left text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FF5300] sm:text-sm sm:leading-6 h-[35px]"
                        aria-haspopup="listbox"
                        aria-expanded="true"
                        aria-labelledby="listbox-label"
                        onClick={() => setIsClickDropdownOpen(!isClickDropdownOpen)}
                      >
                        <span className="flex items-center">
                          <span className="ml-3 block truncate">{selectedOption}</span>
                        </span>
                        <span className="pointer-events-none absolute inset-y-0 right-0 ml-3 flex items-center pr-2">
                          <svg
                            className="h-5 w-5 text-gray-400"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 3a.75.75 0 01.55.24l3.25 3.5a.75.75 0 11-1.1 1.02L10 4.852 7.3 7.76a.75.75 0 01-1.1-1.02l3.25-3.5A.75.75 0 0110 3zm-3.76 9.2a.75.75 0 011.06.04l2.7 2.908 2.7-2.908a.75.75 0 111.1 1.02l-3.25 3.5a.75.75 0 01-1.1 0l-3.25-3.5a.75.75 0 01.04-1.06z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
                      </button>

                      {/* Dropdown List */}
                      <ul
                        className={`${
                          isClickDropdownOpen
                            ? "opacity-1 visible"
                            : "opacity-0 invisible"
                        } absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm transition ease-in duration-100`}
                        role="listbox"
                        aria-labelledby="listbox-label"
                        aria-activedescendant="listbox-option-3"
                      >
                        {clickOptions.map((option) => {
                          return (
                            <li
                              key={`click-${option}`}
                              className="relative cursor-default select-none py-2 pl-3 pr-9 text-gray-900 hover:bg-[#FF5300] hover:text-white transition-colors duration-150 ease-in-out"
                              id="listbox-option-0"
                              role="option"
                              onClick={() => {
                                setSelectedOption(option);
                                setIsClickDropdownOpen(!isClickDropdownOpen);
                                setFieldValue('status', option === 'Completed' ? 1 : option === 'Reversed' ? 2 : 0);
                              }}
                            >
                              <div className="flex items-center">
                                <span className="ml-3 block truncate font-normal">
                                  {option}
                                </span>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                )}

                {tab === "user-questionnaire-reports" && (
                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-gray-100 h-8 px-3 rounded-full flex-[1_1_290px]">
                      <input
                        type="text"
                        className="bg-transparent border-0 outline-0 text-sm flex-1"
                        placeholder="Search"
                      />
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </div>
                    <button type="button" className="h-8 min-w-[116px] flex items-center justify-center bg-[#5C5C5C] rounded-full text-white text-sm">Search</button>
                  </div>
                )}

                {calenderSearch && (
                  <DateRangeSelector show={show} setShow={setShow} range={range} handleSelect={handleSelect} disabled={isSubmitting} />
                  // <div className="flex">
                  //   <div className="bg-[#FF5300] sm:w-[296px] w-full h-[35px] rounded-[56px] flex items-center justify-between px-[18px] rounded-tr-none rounded-br-none border-r border-[#fff]">
                  //     <input
                  //       type="text"
                  //       className="bg-transparent border-none outline-none sm:text-[14px] text-[11px] font-medium leading-[17.07px] text-left text-[#FFFFFF] w-full"
                  //       value={"07/16/2024 - 08/22/2024"}
                  //       onChange={() => {}}
                  //     />
                  //     <img src="https://opinionuniverse.com/templates/opinion/opinion_images/calendar-icon.svg" />
                  //   </div>
                  //   <button className="bg-[#ff5300] border-none outline-none text-[14px] font-medium leading-[17.07px] text-left text-[#FFFFFF] w-[100px] flex items-center justify-center rounded-tr-[22px] rounded-br-[22px]">
                  //     Search
                  //   </button>
                  // </div>
                )}
              </div>
            </Form>
          )
        }}
      </Formik>
    </div>
  );
};

export default HeadingBar;
