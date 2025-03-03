import { useSelector } from "react-redux";

const Stepper = () => {
  const {step} = useSelector((store) => store.stepper);
  
  return (
    <div className="progress_header">
      <div className={`step ${step >= 1 ? 'active' : ''}`}>
        <span className="btn_step_circle">1</span>
        <span className="step_text">Account Detail</span>
      </div>
      <div className={`step ${step >= 2 ? 'active' : ''}`}>
        <span className="btn_step_circle">2</span>
        <span className="step_text">Address</span>
      </div>
      <div className={`step ${step >= 3 ? 'active' : ''}`}>
        <span className="btn_step_circle">3</span>
        <span className="step_text">Social Profiles</span>
      </div>
      <div className={`step ${step >= 4 ? 'active' : ''}`}>
        <span className="btn_step_circle">4</span>
        <span className="step_text">Agreement</span>
      </div>
      <div className={`step ${step >= 5 ? 'active' : ''}`}>
        <span className="btn_step_circle">5</span>
        <span className="step_text">Account Setup</span>
      </div>
    </div>
  );
};

export default Stepper;
