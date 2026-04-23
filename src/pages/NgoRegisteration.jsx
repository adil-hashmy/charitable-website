import React, { useState } from "react";
import axios from "axios";
import Footer from '.././components/Footer'
import { useNavigate } from "react-router-dom";


const NgoRegisteration = () => {
  const navigate = useNavigate();
  const [NgoRegisteration, setNgoRegisteration] = useState({
    title: "",
    name: "",
    category: "",
    amount: "",
    account_no: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setNgoRegisteration({ ...NgoRegisteration, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setNgoRegisteration({ ...NgoRegisteration, image: e.target.files[0] });
    console.log(NgoRegisteration.image);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("NGO_name", NgoRegisteration.NGO_name);
    formData.append("phone", NgoRegisteration.phone);
    formData.append("email", NgoRegisteration.email);
    formData.append("password", NgoRegisteration.password);
    formData.append("address", NgoRegisteration.address);
    formData.append("websiteURL", NgoRegisteration.websiteURL);
    formData.append("image", NgoRegisteration.image);


    // axios
    //     .post('http://localhost:5000/NgoRegisteration', NgoRegisteration)
    axios
      .post("http://localhost:5000/ngoRegistration", formData)
      //   headers: {
      //     'Content-Type': 'multipart/form-data',
      //   },
      // })
      .then((response) => {
        console.log(response.data.message);
        setNgoRegisteration({
          NGO_name: "",
          phone: "",
          email: "",
          password: "",
          address: "",
          websiteURL: "",
          image: "",
        });
        navigate("/successfullyCreated");
      })
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <div className="container text-center">
        <h2>NGO's Registeration</h2>
        <div class="form-container py-5 ps-5">
          <form onSubmit={handleSubmit}>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="text"
                  class="form-control "
                  name="NGO_name"
                  placeholder="NGO Name"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="number"
                  class="form-control "
                  name="phone"
                  placeholder="Phone No."
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="email"
                  class="form-control "
                  name="email"
                  placeholder="Enter Ngo's email"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="password"
                  class="form-control "
                  name="password"
                  placeholder="Enter Password"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="text"
                  class="form-control "
                  name="address"
                  placeholder="Enter Address"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="text"
                  class="form-control "
                  placeholder="Website URL"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="file"
                  class="form-control"
                  name="image"
                  accept=".png, .jpg, .jpeg"
                  onChange={handleImageChange}
                />
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1">
                <button type="submit" class="btn btn-dark my-3 py-3 px-4">
                  Submit
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NgoRegisteration;
