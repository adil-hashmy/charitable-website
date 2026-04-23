import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const PostApproval = () => {
    const navigate = useNavigate();
    const [fundraiser, setFundraiser] = useState(null);

    useEffect(() => {
        const fetchFundraiser = async () => {
            const response = await fetch("/get/fundraiser");
            const json = await response.json();
            if (response.ok) {
                // Fetch the image data for each fundraiser
                const fundraisersWithImage = await Promise.all(
                    json.map(async (fundraiser) => {
                        const imageResponse = await fetch(
                            `/fundraiser/${fundraiser._id}/image`
                        );
                        const blob = await imageResponse.blob();
                        const imageUrl = URL.createObjectURL(blob);

                        return { ...fundraiser, image: imageUrl };
                    })
                );
                setFundraiser(fundraisersWithImage);
            }
        };
        fetchFundraiser();
    }, []);

    const handleApprovePost = async (id) => {
        try {
            const response = await fetch(`/approvePost/${id}`, {
                method: "PUT",
            });
            if (response.ok) {
                // Update the status to 1 in the frontend
                setFundraiser((prevFundraisers) =>
                    prevFundraisers.map((fundraiser) =>
                        fundraiser._id === id ? { ...fundraiser, status: 1 } : fundraiser
                    )
                );
            } else {
                console.log("Failed to approve post");
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleRejectPost = async (id) => {
        try {
            const response = await fetch(`/deletePost/${id}`, {
                method: "DELETE",
            });
            if (response.ok) {
                // Remove the rejected post from the frontend
                setFundraiser((prevFundraisers) =>
                    prevFundraisers.filter((fundraiser) => fundraiser._id !== id)
                );
            } else {
                console.log("Failed to reject post");
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div>

            <div className="container">
                <div className="banner text-center">
                    <h1>
                        Post Approval
                    </h1>
                </div>
                <div className="row">
                    {fundraiser &&
                        fundraiser.map((workout) => (
                            <div className="col-md-4 mb-3">
                                <div className="card" style={{ width: "18rem" }}>
                                    <img src={workout.image} className="card-img-top" alt="..." />
                                    <div className="card-body">
                                        <h6 className="card-text">{workout.description}</h6>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <p
                                                    className="text-danger"
                                                    style={{ marginBottom: "0" }}
                                                >
                                                    Funded
                                                </p>
                                                <p className="text-danger">PKR 0</p>
                                            </div>
                                            <div className="col-md-6">
                                                <p style={{ marginBottom: "0" }}>Still Requires</p>
                                                <p>PKR {workout.amount}</p>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    navigate(`/cases/${workout._id}`, { state: workout });
                                                }}
                                            >
                                                Post Details
                                            </button>
                                            <button
                                                onClick={() => {
                                                    handleApprovePost(workout._id);
                                                }}
                                            >
                                                Approve Post
                                            </button>
                                            <button
                                                onClick={() => {
                                                    handleRejectPost(workout._id);
                                                }}
                                            >
                                                Reject Post
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </div>

        </div>
    );
};

export default PostApproval;
