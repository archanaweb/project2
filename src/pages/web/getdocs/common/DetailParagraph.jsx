import { Link } from 'react-router-dom';

const DetailParagraph = ({ text, isHtml = false }) => {
  return (
    <p
      className="text-[15px] font-normal leading-[18.29px] text-[#000000] mb-4"
      // If isHtml is true, use dangerouslySetInnerHTML to render HTML tags
      {...(isHtml ? { dangerouslySetInnerHTML: { __html: text } } : { children: text })}
    />
  );
};

export default DetailParagraph;
