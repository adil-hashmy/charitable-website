import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Box, Grid } from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useSearchParams } from "react-router-dom";
import { getDonate } from "../../store/AppReducer/action";
import DonateCard from "./DonateCard";

const DonateItems = () => {
  const dispatch = useDispatch();

  const location = useLocation();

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

  useEffect(() => {
    dispatch(getDonate());
  }, [location.search]);

  return (
    <Box m="auto" pt="80px">
      <Grid
        templateColumns={[
          "repeat(1,1fr)",
          "repeat(1,1fr)",
          "repeat(2,1fr)",
          "repeat(2,1fr)",
          "repeat(3,1fr)",
        ]}
        gap="30px"
      >
        {fundraiser.map((e) => {
          return <DonateCard key={e.id} e={e} />;
        })}
      </Grid>
    </Box>
  );
};

export default DonateItems;
