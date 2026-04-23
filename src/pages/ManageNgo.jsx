import { React, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ManageNgo = () => {
    const navigate = useNavigate();
    const [ngoRegistration, setNgoRegistration] = useState(null)

    useEffect(() => {
        const fetchNgoRegisteration = async () => {
            const response = await fetch('/get/ngoRegistration')
            const json = await response.json()
            if (response.ok) {
                // Fetch the image data for each fundraiser
                const ngoRegistrationWithImage = await Promise.all(
                    json.map(async (ngoRegistration) => {
                        const imageResponse = await fetch(`/ngoRegistration/${ngoRegistration._id}/image`);
                        if (imageResponse.ok) {
                            const blob = await imageResponse.blob();
                            const imageUrl = URL.createObjectURL(blob);
                            return { ...ngoRegistration, image: imageUrl };
                        }
                        else {
                            return ngoRegistration; // Return the ngoRegistration as is if image fetch fails
                        }
                    })
                );
                setNgoRegistration(ngoRegistrationWithImage);
            }
        }
        fetchNgoRegisteration()
    }, [])


    const handleEdit = (workout) => {
        console.log(workout)
        navigate(`/edit-ngo-registration/${workout._id}`, { state: workout });
    };

    const handleDelete = async (id) => {
        const response = await fetch(`/ngoRegistration/${id}`, {
            method: 'DELETE',
        });
        if (response.ok) {
            // Remove the deleted NGO from the state
            setNgoRegistration((prevNgoRegistration) =>
                prevNgoRegistration.filter((ngo) => ngo._id !== id)
            );
        }
    };

    return (
        <div>

            <div className="container">
                <div className="banner text-center">
                    <h5>Registered NGO's that are working in Pakistan for medical, emergency, memorial, educational and other social causes etc</h5>
                </div>
                <div className="row">
                    {ngoRegistration && ngoRegistration.map((workout) => (
                        <div className="col-md-4 mb-3">
                            <div className="card" style={{ width: "18rem" }}>
                                <img src={workout.image} className="card-img-top" alt="..." />
                                <div className="card-body">
                                    <h6 className="card-text">{workout.NGO_name}</h6>
                                    <button
                                        onClick={() => {
                                            navigate(`/ngoRegistration/${workout._id}`, { state: workout });
                                        }}
                                    >
                                        View
                                    </button>
                                    <button onClick={() => handleEdit(workout)}>Edit</button>
                                    <button onClick={() => handleDelete(workout._id)}>Delete</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ManageNgo;
