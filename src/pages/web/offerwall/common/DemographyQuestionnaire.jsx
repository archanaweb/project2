import { useState } from "react";
import DemographyLoading from "./DemographyLoading";
import { toast } from "react-toastify";
import { useUserDemographyMutation } from "../../../../services/web/offerwall";
import { useSearchParams } from "react-router-dom";

const DemographyQuestionnaire = ({demographyQuestions, setIsDemographyDone}) => {
  const [userDemography, {isLoading}] = useUserDemographyMutation();

  const [punchSelect, setPunchSelect] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [values, setValues] = useState({});

  const [searchParams] = useSearchParams();
  const sid = searchParams.get('SID');
  const pubId = searchParams.get('pubId');

  const handleUserDemography = async(e) => {
    e.preventDefault();

    try {
        const response = await userDemography(values).unwrap();
        console.log('response: ', response);
        toast.success(response.message);
        setCurrentIndex(currentIndex+1);
        if(currentIndex == demographyQuestions.length - 1){
            setIsDemographyDone(true);
        }
    } catch (error) {
        console.log('Error: ', error.data.message);
        toast.error(error.data.message);
    }
  }

  const handleOptionValue = (e, type, questionId) => {
    e.stopPropagation();

    const target = e.currentTarget;
    const firstChild = target.firstChild;

    if(type == 'select' || type == 'radio'){
        // Remove the classes from all siblings in the parent container
        Array.from(target.parentNode.children).forEach((sibling) => {
            sibling.firstChild.classList.remove('border', 'border-[3px]', 'border-[#fff]', 'bg-red-500');
        });
    
        // Add classes to the first child of the selected option
        firstChild.classList.add('border', 'border-[3px]', 'border-[#fff]', 'bg-red-500');
    }
    // Set values based on type
    if (type === 'select') {
        setValues({
            question: questionId,
            answer: e.target.value,
            sid, 
            pubid: pubId 
        });
    }
    if (type === 'radio') {
        setValues({
            question: questionId,
            answer: target.dataset.optionValue,
            sid, 
            pubid: pubId 
        });
    }
    if (type === 'input') {
        setValues({
            question: questionId,
            answer: target.value,
            sid, 
            pubid: pubId 
        });
    }

};



  return (
    <div className="w-[600px] max-md:w-full m-[2rem_auto] sm:p-8 max-sm:p-4 bg-white rounded-[14px] overflow-hidden relative">
        {
            isLoading && (
                <DemographyLoading />
            )
        }

        <form onSubmit={handleUserDemography}>
            {
                demographyQuestions.length > 0 && demographyQuestions?.map((item, index) => {
                    var optionsResponse = JSON.parse(item.option_response);
                    var options = optionsResponse.result.QuestionOptions;
                    return index === currentIndex && (
                        <div key={item._id}>
                            <div>
                                <span className="text-[40px] font-bold relative inline-block w-[24px] before:content-[''] before:w-[80%] before:block before:bg-[#2010e0] before:h-[5px] before:absolute before:bottom-[2px]">
                                {index + 1}
                                </span>
                                <span className="text-[16px] font-semibold">
                                {"  "}of{" "}
                                {demographyQuestions?.length < 10
                                    ? "0" + demographyQuestions?.length
                                    : demographyQuestions?.length}
                                </span>

                                <h4 className="mt-4 text-[18px] font-bold ">{item.question_text}</h4>

                                {
                                    item.question_type === 'Numeric Open Ended' && (
                                        <div className="mt-2">
                                            <select
                                                name="option"
                                                className="h-[45px] w-full border border-gray-300 rounded-md px-3 outline-0 focus:border-[#ff5300]"
                                                onChange={(e) => handleOptionValue(e, 'select', optionsResponse.result.QuestionText)}
                                            >
                                                {
                                                    options.map((optionItem) => {
                                                        return (
                                                            <option value={optionItem.id} key={optionItem.OptionText}>{optionItem.OptionText}</option>
                                                        )
                                                    })
                                                }
                                            </select>
                                        </div>
                                    )
                                }
                                {
                                    item.question_type === 'Open ended text' && (
                                        <div className="mt-2">
                                            {/* <select
                                                name="option"
                                                className="h-[45px] w-full border border-gray-300 rounded-md px-3 outline-0 focus:border-[#ff5300]"
                                                onChange={(e) => handleOptionValue(e, 'select', optionsResponse.result.QuestionText)}
                                            >
                                                {
                                                    options.map((optionItem) => {
                                                        return (
                                                            <option value={optionItem.id} key={optionItem.OptionText}>{optionItem.OptionText}</option>
                                                        )
                                                    })
                                                }
                                            </select> */}
                                            <input type="text" onChange={(e) => handleOptionValue(e, 'input', optionsResponse.result.QuestionText)} className="h-[45px] w-full border border-gray-300 rounded-md px-3 outline-0 focus:border-[#ff5300]" />
                                        </div>
                                    )
                                }
                                {
                                    item.question_type === 'Open ended date' && (
                                        <div className="mt-2">
                                            <input type="date" onChange={(e) => handleOptionValue(e, 'input', optionsResponse.result.QuestionText)} className="h-[45px] w-full border border-gray-300 rounded-md px-3 outline-0 focus:border-[#ff5300]" />
                                        </div>
                                    )
                                }

                                {
                                    item.question_type === 'Single Punch' && (
                                        <div className="mt-2">
                                            {
                                                options.map((optionItem) => {
                                                    return (
                                                        <div key={optionItem.id} className="gap-2 bg-[#FEFEFE] p-1.5 px-2.5 rounded-md shadow-sm shadow-[rgba(0,0,0,0.02)] hover:shadow-[rgba(27,31,35,0.15)] cursor-pointer border flex items-center mb-3" data-option-value={optionItem.id} onClick={(e) => handleOptionValue(e, 'radio', optionsResponse.result.QuestionText)}>
                                                            <div className="block min-w-[20px] min-h-[20px] outline outline-2 outline-red-500 rounded-full" data-option-value={optionItem.id} >
                                                            </div>
                                                            <span data-option-value={optionItem.id} >{optionItem.OptionText}</span>
                                                        </div>
                                                    )
                                                })
                                            }
                                        </div>
                                    )
                                }

                            </div>

                            <div className="flex justify-end gap-4 mt-10">
                                <button
                                type="submit"
                                className="py-3 px-6 bg-black text-white rounded-full"
                                >
                                {index < demographyQuestions?.length - 1 ? 'Next' : 'Submit'}
                                </button>
                            </div>
                        </div>
                    )
                })
            }  

        </form>

    </div>
  );
};

export default DemographyQuestionnaire;
