import styles from "../styles/resume.module.css";

function Resume({ generalInfo, educationInfo, practicalInfo }){
    return(
        <>

        <div className={styles['infoContainer']}>
            <div className={styles['nameAndContact']}>
                <div className={styles['name']}>
                    <p>{generalInfo.name || 'Firstname LastName'}</p>
                </div>
                <div className={styles['contact']}>
                    <p>Email: {generalInfo.email}</p>
                    <p>Phone: {generalInfo.phone}</p>
                </div>
            </div>

            <div className={styles['educationContainer']}>
                <p>Education</p>
                <hr />
                <div className={styles['separate']}>
                    <p>{educationInfo.school || 'State University'}</p>
                    <p>{educationInfo.from || 'Date from'} - {educationInfo.to || 'Date to'}</p>
                </div>
                <p>{educationInfo.title || 'Computer Science'}</p>
            </div>

            <div className={styles['experienceContainer']}>
                <p>Experience</p>
                <hr></hr>
                <div className={styles['separate']}>
                    <p>{practicalInfo.company || 'Company Name'}</p>
                    <p>{practicalInfo.from || 'Date'} - {practicalInfo.to || ''}</p>
                </div>
                <p>{practicalInfo.position || 'Position'}</p>

                <ul>
                    <li>{practicalInfo.point1 || 'Lorem ipsum dolor sit amet consectetur adipisicing elit.'}</li>
                    <li>{practicalInfo.point2 || 'Lorem ipsum dolor sit amet consectetur adipisicing elit.'}</li>
                    <li>{practicalInfo.point3 || 'Lorem ipsum dolor sit amet consectetur adipisicing elit.'}</li>
                </ul>
            </div>
        </div>

        
        
       
        </>
    );
}

export {Resume};