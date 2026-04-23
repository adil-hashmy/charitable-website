import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {

    const [credentials, setCredentials] = useState({
        email: '',
        password: '',
    });

    const [loginStatus, setLoginStatus] = useState({
        message: '',
        error: false,
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await axios
            .post('http://localhost:5000/adminLogin', credentials)
            .then((response) => {
                setCredentials({
                    email: '',
                    password: '',
                });


                setLoginStatus({ message: 'Login successful', error: false });
                navigate('/adminHome');

            })
            .catch((error) => {
                console.log(error);
                setLoginStatus({ message: 'Login failed. Please check your credentials.', error: true });
            }
            );
    };

    return (
        <div>
            {loginStatus.message && (
                <div className={`alert ${loginStatus.error ? 'alert-danger' : 'alert-success'}`} role="alert">
                    {loginStatus.message}
                </div>
            )}
            <section>
                <div className="container bg-success my-5">
                    <div className="row">
                        <div className="col-md-3 text-center">
                            <img src="logo192.png" alt="" />
                            <h5>Welcome to Charitable</h5>
                            <p className="text-muted">Pakistan Largest Crowdfunding Site</p>
                        </div>
                        <div className="col-md-9 text-center">
                            <h5 className="text-muted">Quickly login using</h5>
                            <Link className='btn btn-primary' to="">Facebook</Link> <Link className='btn btn-danger' to="">Google</Link>
                            <hr />
                            <form onSubmit={handleSubmit}>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={credentials.email}
                                    onChange={handleChange}
                                />
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={credentials.password}
                                    onChange={handleChange}
                                />
                                <button type="submit">Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>

    );
};

export default AdminLogin;