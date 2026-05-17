
import { useState } from "react";
import { GeneralInfo } from "./general-info";
import { EducationInfo } from "./education-info";
import { PracticalInfo } from "./practical-info";
import { Resume } from "./resume";

function App(){
    const [generalInfo, setGeneralInfo] = useState({
        name: "",
        email: "",
        phone: ""
    });

    const [educationInfo, setEducationInfo] = useState({
        school: "",
        title: "",
        from: "",
        to: ""
    });

    const [practicalInfo, setPracticalInfo] = useState({
        company: "",
        position: "",
        from: "",
        to: "",
        point1: "",
        point2: "",
        point3: ""
    });

    return(
        <div className="resumeAndInfoContainer">
            <div className="info-section">
                <GeneralInfo
                    generalInfo={generalInfo}
                    setGeneralInfo={setGeneralInfo}
                />
                <EducationInfo
                    educationInfo={educationInfo}
                    setEducationInfo={setEducationInfo}
                />
                <PracticalInfo
                    practicalInfo={practicalInfo}
                    setPracticalInfo={setPracticalInfo}
                />
            </div>

            <div className="resumeContainer">
                <Resume
                    generalInfo={generalInfo}
                    educationInfo={educationInfo}
                    practicalInfo={practicalInfo}
                />
            </div>
        </div>
    );
}

export {App};