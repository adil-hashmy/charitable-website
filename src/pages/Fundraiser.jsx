import React, { useState, useEffect } from "react";
import { Form, Button } from 'react-bootstrap';
import axios from "axios";
import Footer from "./../components/Footer";
import { useNavigate } from "react-router-dom";

const Fundraiser = () => {

  const userDataString = localStorage.getItem("userData");
  const userData = JSON.parse(userDataString);
  console.log(userData.userId);

  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get("/get/categories");
        setCategories(response.data);
        console.log(response.data)
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);


  const [fundraiser, setFundraiser] = useState({
    title: "",
    name: "",
    category: "",
    cnic: "",
    address: "",
    amount: "",
    account_no: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setFundraiser({ ...fundraiser, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setFundraiser({ ...fundraiser, image: e.target.files[0] });
    console.log(fundraiser.image);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("user_id", userData.userId);
    formData.append("title", fundraiser.title);
    formData.append("name", fundraiser.name);
    formData.append("category", fundraiser.category);
    formData.append("cnic", fundraiser.cnic);
    formData.append("address", fundraiser.address);
    formData.append("amount", fundraiser.amount);
    formData.append("account_no", fundraiser.account_no);
    formData.append("description", fundraiser.description);
    formData.append("image", fundraiser.image);

    console.log(formData)

    axios
      .post("http://localhost:5000/fundraiser", formData)
      .then((response) => {
        console.log(response.data.message);
        setFundraiser({
          // user_id: "",
          title: "",
          name: "",
          category: "",
          cnic: "",
          address: "",
          amount: "",
          account_no: "",
          description: "",
          image: "",
        });
        navigate("/successfullyCreated");
      })
      .catch((error) => console.log(error));
  };



  return (
    <div>
      <div className="container text-center">
        <h2>Create a Donation Post</h2>
        <div class="form-container py-5 ps-5">
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="text"
                  class="form-control "
                  name="title"
                  placeholder="Title"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="text"
                  class="form-control "
                  name="name"
                  placeholder="Name of the person who gets benefit from this fundraiser"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <Form.Group controlId="category">
                  <Form.Control
                    as="select"
                    name="category"
                    value={fundraiser.category}
                    onChange={handleChange}
                  >
                    <option value="">Select a category</option>
                    {categories.map((option) => (
                      <option key={option.title} value={option.title}>
                        {option.title}
                      </option>
                    ))}
                  </Form.Control>
                </Form.Group>

              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="number"
                  class="form-control "
                  name="cnic"
                  placeholder="CNIC"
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
                  placeholder="Address"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="number"
                  class="form-control "
                  name="amount"
                  placeholder="Enter Amount Required"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1 mb-3">
                <input
                  type="number"
                  class="form-control "
                  name="account_no"
                  placeholder="Enter Account Number"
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
              <div class="col-sm-9 offset-sm-1 mb-3">
                <textarea
                  class="form-control "
                  name="description"
                  rows="3"
                  placeholder="Case Description"
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>
            <div class="form-group row">
              <div class="col-sm-9 offset-sm-1">
              <button type="submit" className="btn btn-dark my-3 py-3 px-4 blue-background">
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

export default Fundraiser;
