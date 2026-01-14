import { useState } from "react";
import ProfileCard from "./ProfileCard";
import FormValidation from "./FormValidation";

const Accordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="accordion">
      {["Static Profile Card", "Form Input Validation"].map((title, index) => (
        <div key={index}>
          <button onClick={() => toggle(index)} className="acc-btn">
            {title}  (with Accordion) - Click here 
          </button>
          {openIndex === index && (
            <div className="acc-panel">
                {index === 0 ? <ProfileCard /> : <FormValidation />}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
