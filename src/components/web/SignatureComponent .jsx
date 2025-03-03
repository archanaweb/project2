import { forwardRef } from "react";
import SignaturePad from "react-signature-pad-wrapper";

const SignatureComponent = forwardRef(function SignatureComponent(props, ref) {
  return (
    <div className="signature_pad">
      <SignaturePad
        ref={ref}
        width={500}
        height={300}
        style={{
          border: "2px solid rgb(204, 204, 204)",
          padding: "10px",
        }}
      />
      <button
        onClick={() => ref.current.clear()}
        className="bg-[#ccc] p-[5px_10px] rounded text-[#000000] text-[14px] font-semibold my-4"
      >
        Clear
      </button>
    </div>
  );
});

export default SignatureComponent;
