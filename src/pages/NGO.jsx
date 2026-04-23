import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from "./../components/Footer";
const NGO = () => {

    const navigate = useNavigate();
    const [ngoRegistration, setNgoRegistration] = useState(null)

    useEffect(() => {
        const fetchNgoRegisteration = async () => {
            const response = await fetch('/get/ngoRegistration')
            const json = await response.json()
            console.log(json)
            if (response.ok) {
                // Fetch the image data for each fundraiser
                const ngoRegistrationWithImage = await Promise.all(
                    json.map(async (ngoRegistration) => {
                        const imageResponse = await fetch(`/ngoRegistration/${ngoRegistration._id}/image`);
                        console.log(imageResponse)
                        const blob = await imageResponse.blob();
                        const imageUrl = URL.createObjectURL(blob);

                        return { ...ngoRegistration, image: imageUrl };
                    })
                );
                setNgoRegistration(ngoRegistrationWithImage);
            }
        }
        fetchNgoRegisteration()
    }, [])
    return (
        <div>
            <div className="container">
                <div className="banner text-center">
                    <h5><b>Registered NGO's that are working in Pakistan for medical, emergency, memorial, educational and other social causes etc</b></h5>
                </div>
                <div className="row pt-5">
                    {ngoRegistration && ngoRegistration.map((workout) => (
                        <div className="col-md-4 mb-3">
                            <div className="card" style={{ width: "18rem" }}>
                                <img src={workout.image} className="card-img-top" alt="..." />
                                <div className="card-body">
                                <h6 className="card-text" style={{ color: 'black', fontSize: '16px' }}>
  {workout.NGO_name}
</h6>
                                    <button
                                        onClick={() => {
                                            navigate(`/ngoRegistration/${workout._id}`, { state: workout });
                                        }}

                                        style={{
                                            backgroundColor: 'pink',
                                            color: 'white',
                                            padding: '5px',
                                            borderRadius: '5px',
                                            border: 'none',
                                            cursor: 'pointer',
                                          }}
                                    >
                                        Details
                                    </button>


                              




                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default NGO;