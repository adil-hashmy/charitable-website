import React from "react";
import { useNavigate } from "react-router-dom";

function Protected({ children }) {
    const navigate = useNavigate();
    const userData = localStorage.getItem("userData")
    console.log(userData);

    if (userData) {
        return children
    }
    else
        navigate('/')

}

export default Protected;