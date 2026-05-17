import styles from "../styles/left-section.module.css";

function PracticalInfo({ practicalInfo, setPracticalInfo }){
    function handleChange(e){
        const { name, value } = e.target;
        setPracticalInfo(prev => ({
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
                         <h2>Practical Experience</h2>
            
<label htmlFor="company">Company name: </label>
                         <input
                             id="company"
                             name="company"
                             value={practicalInfo.company}
                             onChange={handleChange}
                             placeholder="Ex: Apple"
                         />

                         <label htmlFor="position">Position/Title: </label>
                         <input
                             id="position"
                             name="position"
                             value={practicalInfo.position}
                             onChange={handleChange}
                             placeholder="Ex: Intern"
                         />
            
                         <h4>Date of Work</h4>
                         <label htmlFor="work-from">From: </label>
                         <input
                             id="work-from"
                             name="from"
                             value={practicalInfo.from}
                             onChange={handleChange}
                             type="date"
                         />
                         <label htmlFor="work-to">To: </label>
                         <input
                             id="work-to"
                             name="to"
                             value={practicalInfo.to}
                             onChange={handleChange}
                             type="date"
                         />

                         <h4>What did you do in the role?</h4>
                         <label htmlFor="point1">Point 1</label>
                         <input
                             id="point1"
                             name="point1"
                             value={practicalInfo.point1}
                             onChange={handleChange}
                         />
                         <label htmlFor="point2">Point 2</label>
                         <input
                             id="point2"
                             name="point2"
                             value={practicalInfo.point2}
                             onChange={handleChange}
                         />
                         <label htmlFor="point3">Point 3</label>
                         <input
                             id="point3"
                             name="point3"
                             value={practicalInfo.point3}
                             onChange={handleChange}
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

export {PracticalInfo};