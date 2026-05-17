import styles from "../styles/left-section.module.css";

function GeneralInfo({generalInfo, setGeneralInfo}){

        function handleChange(e){
        const { name, value } = e.target;

        setGeneralInfo({
            ...generalInfo,
            [name]: value
        });
    }

    function handleSubmit(e){
        e.preventDefault();
        
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <h2>General Information</h2>

                <label htmlFor="name">Name: </label>
                <input
                    id="name"
                    name="name"
                    value={generalInfo.name}
                    onChange={handleChange}
                    placeholder="Ex: John Smith"
                />

                <label htmlFor="email">Email: </label>
                <input
                    id="email"
                    name="email"
                    value={generalInfo.email}
                    onChange={handleChange}
                    placeholder="Ex: someone@email.com"
                />

                <label htmlFor="phone">Phone number: </label>
                <input
                    id="phone"
                    name="phone"
                    value={generalInfo.phone}
                    onChange={handleChange}
                    placeholder="Ex: 1234567890"
                />

                <button
                    className={styles['submitBtn']}
                    type="submit"
                >
                    Submit
                </button>

                <hr></hr>
                
            </form>
        </>
    );
}

export {GeneralInfo}