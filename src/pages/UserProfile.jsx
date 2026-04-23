import { React, useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../UserProfile.css";
import Footer from "./../components/Footer";

const UserProfile = () => {

    const userDataString = localStorage.getItem("userData");
    const userData = JSON.parse(userDataString);

    const [cases, setCases] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("/user/cases", {
                    params: {
                        user_id: userData.user._id
                    }
                });
                setCases(response.data);
                console.log(response.data)
            } catch (error) {
                console.log(error);
            }
        };

        fetchData();
    }, []);

    const [totalAmount, setTotalAmount] = useState(0);

    useEffect(() => {
        const fetchTotalAmount = async () => {
            try {
                const response = await axios.get("/user/totalDonation", {
                    params: {
                        user_id: userData.user._id
                    }
                });
                setTotalAmount(response.data.total_amount);
            } catch (error) {
                console.log(error);
            }
        };

        fetchTotalAmount();
    }, []);

    return (
        <div>
            <div className="container">
                <div className="main-body">
                    <div className="row gutters-sm">
                        <div className="col-md-4 mb-3">
                            <div className="card">
                                <div className="card-body">
                                    <div className="d-flex flex-column align-items-center text-center">
                                        <img src="https://bootdey.com/img/Content/avatar/avatar7.png" alt="Admin" className="rounded-circle" width="150" />
                                        <div className="mt-3">
                                            <h4>{userData.user.fname}</h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-8">
                            <div className="card mb-3">
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-sm-3">
                                            <h6 className="mb-0">Full Name</h6>
                                        </div>
                                        <div className="col-sm-9 text-secondary">
                                            {userData.user.fname}
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="row">
                                        <div className="col-sm-3">
                                            <h6 className="mb-0">Email</h6>
                                        </div>
                                        <div className="col-sm-9 text-secondary">
                                            {userData.user.email}
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="row">
                                        <div className="col-sm-3">
                                            <h6 className="mb-0">Mobile</h6>
                                        </div>
                                        <div className="col-sm-9 text-secondary">
                                            {userData.user.phone}
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="row">
                                        <div className="col-sm-12 pt-3">
                                            <Link className="btn btn" target="__blank" to="#" style={{ color: "white", background: "#9c3353" }}>Edit</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row gutters-sm">
                                <div className="col-sm-6 mb-3">
                                    <div className="card h-100">
                                        <div className="card-body">
                                            <h6 className="d-flex align-items-center mb-3">
                                                <i className="material-icons text-info mr-2">
                                                    Case Posted
                                                </i>
                                            </h6>
                                            {cases.length > 0 ? (
                                                <ul>
                                                    {cases.map((caseItem) => (
                                                        <li key={caseItem._id}>{caseItem.title}</li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <p>No cases posted</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="col-sm-6 mb-3">
                                    <div className="card h-100">
                                        <div className="card-body">
                                            <h6 className="d-flex align-items-center mb-3">
                                                <i className="material-icons text-info mr-2">
                                                    Total Donation
                                                </i>
                                            </h6>
                                            <small>PKR {totalAmount}</small>
                                        </div>
                                    </div>
                                </div>
                            </div>



                        </div>
                    </div>

                </div>
            </div >
            <Footer />
        </div >
    );
};

export default UserProfile;
