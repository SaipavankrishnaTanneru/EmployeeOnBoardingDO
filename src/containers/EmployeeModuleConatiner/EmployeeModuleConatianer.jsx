import React from "react";
import EmployeeOnboardingHeader from "../../components/EmployeeModuleHeaderComponent/EmployeeOnboardingHeader";
import OnBoardingEmployeeNav from "../../components/OnBoardingStatus/OnBoardingEmployeeNav";
import Styles from "./EmployeeModuleConatiner.module.css";
import EmployeeProfileContainer from "../EmployeeProfileContainer/EmployeeProfileConytainer";

const EmployeeModuleContainer = () => {
  return (
    <div className={Styles.widthpp}>
 <div className={Styles.moduleWrapper}>
     
      <EmployeeOnboardingHeader />

      {/* --- Main Container --- */}
      <div className={Styles.mainContainer}>
        {/* Profile Card */}
        <EmployeeProfileContainer />

        {/* Stepper and Forms Section */}
        <div className={Styles.navSection}>
          <OnBoardingEmployeeNav />
        </div>
      </div>
    </div>
    </div>
   
  );
};

export default EmployeeModuleContainer;
