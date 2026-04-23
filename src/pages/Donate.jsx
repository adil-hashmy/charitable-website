import {
  Box,
  Flex,
  Text,
  Stack,
  InputGroup,
  Input,
  Button,
  InputRightElement,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import axios from 'axios'
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.js';

const Donate = () => {

  const navigate = useNavigate();
  const [fundraiser, setFundraiser] = useState(null);

  useEffect(() => {

    const fetchFundraiser = async () => {
      try {
        const response = await fetch("/get/fundraiser/approve");
        const json = await response.json();
        if (response.ok) {
          const fundraisersWithImage = await Promise.all(
            json.map(async (fundraiser) => {
              console.log(fundraiser._id);
              const data = await fetchTotalAmount(fundraiser._id);
              const imageResponse = await fetch(
                `/fundraiser/${fundraiser._id}/image`
              );
              const blob = await imageResponse.blob();
              const imageUrl = URL.createObjectURL(blob);
              console.log({ ...fundraiser, image: imageUrl, data })
              return { ...fundraiser, image: imageUrl, data };
            })
          );
          setFundraiser(fundraisersWithImage);
        }
      } catch (error) {
        console.error(error);
        // Handle error
      }
    };

    const fetchTotalAmount = async (fundraiserId) => {
      try {
        const response = await axios.get(`/total_amount/${fundraiserId}`);
        console.log(response.data.total_amount);
        return response.data.total_amount;
      } catch (error) {
        console.error(error);
      }
    };

    fetchFundraiser();
  }, []);

  return (
    <Box>
      <div className="container">
        <div className="row">
          {fundraiser &&
            fundraiser.map((workout) => (
              <div className="col-md-4 mb-3" key={workout._id}>
                <div className="card" style={{ width: "18rem" }}>
                  <img src={workout.image} className="card-img-top" alt="..." />
                  <div className="card-body">
                  <h6 className="card-text" style={{ fontSize: "14px", color: "#333333" }}>
  {workout.description}
</h6>

                    <div className="row">
                      <div className="col-md-6">
                      <p className="text-danger" style={{ marginBottom: "0", color: "red", fontWeight: "bold" }}>
  Funded
</p>
                        <p className="text-danger">PKR {workout.data}</p>
                      </div>
                      <div className="col-md-6">
                      <p style={{ marginBottom: "0", fontSize: "16px", fontWeight: "bold" }}>Still Requires</p>
<p style={{ fontSize: "14px" }}>PKR {workout.amount - workout.data}</p>

                      </div>
                      <Button
  onClick={() => {
    navigate(`/cases/${workout._id}`, { state: workout });
  }}
  style={{
    display: 'inline-block',
    padding: '10px 20px',
    fontSize: '16px',
    fontWeight: 'bold',
    textAlign: 'center',
    textDecoration: 'none',
    border: 'none',
    borderRadius: '4px',
    color: '#ffffff',
    backgroundColor: '#337ab7',
    cursor: 'pointer',
  }}
>
  Post Details
</Button>

                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
      <Footer />
    </Box >
  );
};

export default Donate;
