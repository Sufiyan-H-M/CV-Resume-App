import styles from "../styles/left-section.module.css";

function EducationInfo({ educationInfo, setEducationInfo }){
    function handleChange(e){
        const { name, value } = e.target;
        setEducationInfo(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e){
        e.preventDefault();
    }

    return(
        <>
            <form onSubmit={handleSubmit}>
             <h2>Education Experience</h2>

             <label htmlFor="school">School/University name: </label>
             <input
                 id="school"
                 name="school"
                 value={educationInfo.school}
                 onChange={handleChange}
                 placeholder="Ex: My school"
             />

             <label htmlFor="title">Title/Field of study: </label>
             <input
                 id="title"
                 name="title"
                 value={educationInfo.title}
                 onChange={handleChange}
                 placeholder="Ex: Computer Science"
             />

             <h4>Date of Study</h4>
             <label htmlFor="edu-from">From: </label>
             <input
                 id="edu-from"
                 name="from"
                 value={educationInfo.from}
                 onChange={handleChange}
                 type="date"
             />
             <label htmlFor="edu-to">To: </label>
             <input
                 id="edu-to"
                 name="to"
                 value={educationInfo.to}
                 onChange={handleChange}
                 type="date"
             />

                

                <button type="submit" className={styles['submitBtn']}>Submit</button>

                <div className={styles.addContainer}>
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M440-280h80v-160h160v-80H520v-160h-80v160H280v80h160v160Zm40 200q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
                </div>

                <hr></hr>
            </form>
            
        </>
    );
}

export {EducationInfo};