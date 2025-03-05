import { useState } from "react";
import DemographyLoading from "./DemographyLoading";
import { toast } from "react-toastify";
import { useUserDemographyMutation } from "../../../../services/web/offerwall";

const DemographyQuestionnaire = ({demographyQuestions}) => {
  const [userDemography, {isLoading}] = useUserDemographyMutation();

  const [punchSelect, setPunchSelect] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [values, setValues] = useState({});

  const handleUserDemography = async(e) => {
    e.preventDefault();

    await setValues((prevVal) => ({ ...prevVal, sid: 'bilal', pubid: 2 }));

    try {
        const response = await userDemography(values).unwrap();
        console.log('response: ', response);
        toast.success(response.message);
        setCurrentIndex(currentIndex+1);
    } catch (error) {
        console.log('Error: ', error.message);
        toast.error(error.message);
    }
  }

  const handleOptionValue = (e, type, questionId) => {
    e.stopPropagation();

    const target = e.currentTarget;
    const firstChild = target.firstChild;

    // Remove the classes from all siblings in the parent container
    Array.from(target.parentNode.children).forEach((sibling) => {
        sibling.firstChild.classList.remove('border', 'border-[3px]', 'border-[#fff]', 'bg-red-500');
    });

    // Add classes to the first child of the selected option
    firstChild.classList.add('border', 'border-[3px]', 'border-[#fff]', 'bg-red-500');

    console.log('e: ', target.dataset.optionValue);
    console.log('type: ', type);
    console.log('questionId: ', questionId);

    // Set values based on type
    if (type === 'select') {
        setValues({
            questionId,
            answer: e.target.value
        });
    }
    if (type === 'radio') {
        setValues({
            questionId,
            answer: target.dataset.optionValue
        });
    }
};



  return (
    <div className="w-[600px] m-[2rem_auto] bg-white rounded-[14px] overflow-hidden p-8 relative">
        {
            isLoading && (
                <DemographyLoading />
            )
        }

        <form onSubmit={handleUserDemography}>
            {
                demographyQuestions?.data?.map((item, index) => {
                    var optionsResponse = JSON.parse(item.option_response);
                    var options = optionsResponse.result.QuestionOptions;
                    return index === currentIndex && (
                        <div key={item._id}>
                            <div>
                                <span className="text-[40px] font-bold relative inline-block w-[24px] before:content-[''] before:w-[80%] before:block before:bg-[#2010e0] before:h-[5px] before:absolute before:bottom-[2px]">
                                {index + 1}
                                </span>
                                <span className="text-[16px] font-semibold">
                                of{" "}
                                {demographyQuestions?.data?.length < 10
                                    ? "0" + demographyQuestions?.data?.length
                                    : demographyQuestions?.data?.length}
                                </span>

                                <h4 className="mt-4 text-[18px] font-bold ">{item.question_text}</h4>

                                {
                                    item.question_type === 'Numeric Open Ended' && (
                                        <div className="mt-2">
                                            <select
                                                name="option"
                                                className="h-[45px] w-full border border-gray-300 rounded-md px-3 outline-0 focus:border-[#ff5300]"
                                                onChange={(e) => handleOptionValue(e, 'select', optionsResponse.result.QuestionId)}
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
                                    item.question_type === 'Single Punch' && (
                                        <div className="mt-2">
                                            {
                                                options.map((optionItem) => {
                                                    return (
                                                        <div key={optionItem.id} className="gap-2 bg-[#FEFEFE] p-1.5 px-2.5 rounded-md shadow-sm shadow-[rgba(0,0,0,0.02)] hover:shadow-[rgba(27,31,35,0.15)] cursor-pointer border flex items-center mb-3" data-option-value={optionItem.id} onClick={(e) => handleOptionValue(e, 'radio', optionsResponse.result.QuestionId)}>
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
                                {index < demographyQuestions?.data?.length - 1 ? 'Next' : 'Submit'}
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
