import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { useParams } from 'react-router-dom';

const NgoDetails = ({ }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [cases, setCases] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCases = async () => {
            try {
                const response = await axios.get(`/ngocases/${id}`);
                const tableFields = response.data.tableFields;
                setCases(tableFields);
                console.log(tableFields);

                // Fetch images and total amount for each case
                tableFields.forEach((caseItem) => {
                    const fetchImageAndTotalAmount = async () => {
                        try {
                            const imageResponse = await axios.get(`/ngocases/${caseItem._id}/image`, {
                                responseType: "arraybuffer",
                            });
                            const totalAmountResponse = await fetchTotalAmount(caseItem._id);
                            console.log(totalAmountResponse);

                            console.log(imageResponse.data)
                            const blob = new Blob([imageResponse.data], { type: imageResponse.headers["content-type"] });
                            const imageUrl = URL.createObjectURL(blob);

                            // Update the image URL and total amount for the specific case
                            setImages((prevImages) => ({
                                ...prevImages,
                                [caseItem._id]: imageUrl,
                            }));
                            setTotalAmounts((prevTotalAmounts) => ({
                                ...prevTotalAmounts,
                                [caseItem._id]: totalAmountResponse,
                            }));
                        } catch (error) {
                            console.error("Error fetching image or total amount:", error);
                        }
                    };

                    fetchImageAndTotalAmount();
                });
            } catch (error) {
                setError(error.message);
            }
        };

        const fetchTotalAmount = async (caseId) => {
            console.log(id)
            try {
                console.log(caseId)
                const response = await axios.get(`/total_amount/${id}`);
                console.log(response.data)
                return response.data;
            } catch (error) {
                console.error("Error fetching total amount:", error);
            }
        };


        fetchCases();
    }, [id]);

    // State to store the images and total amounts
    const [images, setImages] = useState({});
    const [totalAmounts, setTotalAmounts] = useState({});

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!cases) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <div className="container">
                <div className="banner text-center">
                    <h5>
                        Cases Related to {cases[0].ngo_name}
                    </h5>
                </div>
                <div className="row">
                    {cases.map((caseItem) => (
                        <div className="col-md-4 mb-3" key={caseItem._id}>
                            <div className="card" style={{ width: "18rem" }}>
                                {images[caseItem._id] && <img src={images[caseItem._id]} alt="Ngo Case Image" />}
                                <div className="card-body">
                                    <h6 className="card-text">{caseItem.description}</h6>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <p className="text-danger" style={{ marginBottom: "0" }}>
                                                Still Requires
                                            </p>
                                            <p className="text-danger">PKR {caseItem.amount}</p>
                                        </div>
                                        <div className="col-md-6">
                                            <p style={{ marginBottom: "0" }}>Funded</p>
                                            {totalAmounts[caseItem._id] && typeof totalAmounts[caseItem._id] === 'object' ? (
                                                <p>{totalAmounts[caseItem._id].total_amount}</p>
                                            ) : (
                                                <p>{totalAmounts[caseItem._id]}</p>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => {
                                                navigate(`/ngocasedetail/${caseItem._id}`, { state: caseItem });
                                            }}
                                        >
                                            Post Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NgoDetails;
