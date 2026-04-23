import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
// import { isAuthenticated, removeToken } from './authService';


export default function AdminNav() {
    // const navigate = useNavigate();

    // const handleLogout = () => {
    //     // Clear the JWT token from the browser's cookies
    //     removeToken();

    //     // Redirect to the desired page or perform any other action
    //     navigate('/');
    // };

    // const handleProtectedRequest = () => {
    //     // Make a request to a protected route
    //     axios
    //         .get('http://localhost:5000/protected-route', {
    //             headers: {
    //                 Authorization: `Bearer ${Cookies.get('token')}`, // Include the JWT token in the request headers
    //             },
    //         })
    //         .then((response) => {
    //             console.log(response.data.message);
    //         })
    //         .catch((error) => console.log(error));
    // };

    // if (!isAuthenticated()) {
    //     navigate('/');
    //     return null;
    // }
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="#">Charitable Admin Panel</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/adminHome">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/postApproval">Post Approval</Link>
                            </li>
                            {/* <li className="nav-item">
                                <Link className="nav-link" to="/fundras">Lend</Link>
                            </li> */}
                            <li className="nav-item">
                                <Link className="nav-link" to="/manageCategory">Categories</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/ngoRegistration">Ngo Registration</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/adminLogin">Login</Link>
                            </li>
                        </ul>
                        {/* <Link className="btn btn-outline-primary mx-3" to="/login">Login</Link>
                        <Link className="btn btn-outline-primary" to="/signup">Sign Up</Link> */}
                        {/* <button onClick={handleProtectedRequest}>Make Protected Request</button> */}
                        {/* <button onClick={handleLogout}>Logout</button> */}
                    </div>
                </div>
            </nav>
        </div>
    );
};

