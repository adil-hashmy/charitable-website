import {
  Flex,
  Box,
  Text,
  Center,
  Heading,
  Button,
  Image,
  useDisclosure,
  Modal,
  ModalBody,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  Select,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { AiFillRightCircle } from "react-icons/ai";
import { BsTelephone } from "react-icons/bs";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import ReviewCard from "./ReviewCard";
import HomePageFund from "./HomePageFund"
import Footer from "./../components/Footer";

const Home = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const navigate = useNavigate();

  const phoneNumber = "+923481013144"; // Replace with your WhatsApp number

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${phoneNumber}`, "_blank");
  };

  const [featuredData, setFeaturedData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/featuredData");
        setFeaturedData(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);


  const [totalNgo, setTotalNgo] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/total/ngo");
        setTotalNgo(response.data.count);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const [amountSum, setAmountSum] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/api/amountSum");
        setAmountSum(response.data.sum);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);


  const [totalCases, setTotalCases] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/total/approvedCases");
        setTotalCases(response.data.count);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const handleClick = () => {
    navigate('/fundraiser')
  }

  return (
    <>
      <div>
        <Box
          h={"550px"}
          maxH={"680px"}
          w={"100%"}
          bgImage="./charitable_logo.png"
          bgPos={"right"}
          bgRepeat={"no-repeat"}
        >
          <Center>
            <Flex
              minH={"45px"}
              w={"fit-content"}
              shadow={"rgba(0, 0, 0, 0.35) 0px 5px 15px"}
              mt={"10px"}
              justifyContent={"space-evenly"}
              alignItems={"center"}
              lineHeight={2}
              p="8px 10px"
              borderRadius={"5px"}
            >
              <Text fontSize={"18px"}>
                {featuredData &&
                  featuredData.map((workout) => (
                    <Link
                      to={`/cases/${workout._id}`}
                      style={{ textDecoration: "none", color: "black" }}
                    >
                      <p>{workout.title}</p>
                    </Link>
                  ))}
              </Text>

              <AiFillRightCircle
                color="#9c3353"
                style={{ height: "28px", width: "35px" }}
              />
            </Flex>
          </Center>
          <Box
            textAlign={"left"}
            ml={{ base: 0, md: "3%", lg: "8%" }}
            mt={"6%"}
          >
            <Heading>Charitable</Heading>
            <Text mt={"1%"} mb={"2%"} fontSize={"32px"}>
              Free Crowdfunding for Pakistan
            </Text>
            <Text fontSize={"20px"} noOfLines={4}>
              Raise funds online for medical emergencies
              <br /> and social causes
            </Text>
            <Button
              color={"white"}
              bgColor={"#9c3353"}
              fontSize={"20px"}
              fontWeight="400s"
              mt={"1%"}
              borderRadius={"25px"}
              padding={"2%"}
              onClick={(handleClick)}
            >
              Start a fundraiser - it's FREE
            </Button>
            <Flex
              w={"40%"}
              justifyContent={"space-around"}
              mt={"3%"}
              fontSize={"20px"}
            >
              <Box>
                <Text as={"b"} color={"#9c3353"}>
                  {totalNgo}
                </Text>
                <br />
                <Text>Ngo Registered</Text>
              </Box>
              <hr
                style={{
                  height: "50px",
                  marginTop: "2px",
                  border: "1px solid #9c3353",
                }}
              />
              <Box>
                <Text as={"b"} color={"#9c3353"}>
                  {amountSum}
                </Text>
                <br />
                <Text>Donation Raised</Text>
              </Box>
              <hr
                style={{
                  height: "50px",
                  marginTop: "2px",
                  border: "1px solid #9c3353",
                }}
              />
              <Box>
                <Text as={"b"} color={"#9c3353"}>
                  {totalCases}
                </Text>
                <br />
                <Text>Active Cases</Text>
              </Box>
            </Flex>
          </Box>
          <Center mt={"5%"}>
            <Box
              shadow={"rgba(0, 0, 0, 0.35) 0px 5px 15px"}
              minH={"70px"}
              w={"70%"}
              borderRadius="10px"
            >
              <Flex justifyContent={"space-between"} alignItems={"center"}>
                <hr
                  style={{
                    minHeight: "70px",
                    width: "4px",
                    border: "1px solid #9c3353",
                    backgroundColor: "#9c3353",
                  }}
                />
                <Box>
                  <Flex>
                    <Text fontSize={"2xl"}>
                      Our crowdfunding platform charges NO fees
                    </Text>
                  </Flex>
                </Box>
                <Text mr={"2%"} as={"b"} fontSize={"5xl"} color={"#9c3353"}>
                  0%
                </Text>
              </Flex>
            </Box>
          </Center>
        </Box>
        <HomePageFund />
        <Center>
          <Link to="/donate">
            <Text as={"u"} fontSize={"20px"} color={"#9c3353"}>
              See fundraisers
            </Text>
          </Link>
        </Center>
        <Center>
          <Box
            w={"80%"}
            minH={"350px"}
            mt={"4%"}
            shadow={"rgba(0, 0, 0, 0.35) 0px 5px 15px"}
          >
            <Flex justifyContent={"space-around"} wrap={"wrap"} mt={"3%"}>
              <Box w={"30%"}>
                <Image src="./img1.png" height={"350px"} />
              </Box>
              <Box w={"68%"}>
                <Text as={"b"} fontSize={"20px"}>
                  Charitable app - fundraise and donate
                  <br /> seamlessly!
                </Text>
                <Text mt={"2%"} mb={"2%"}>
                  Set up and manage your fundraiser or donate to different
                  <br /> causes from your mobile at anytime and from anywhere
                </Text>
                <Center>
                  <Text as={"b"} fontSize={"20px"}>
                    Coming Soon on Android & IOS
                  </Text>
                </Center>
                <Center>
                  <Flex
                    mt={"2%"}
                    mb={"4%"}
                    justifyContent={"space-evenly"}
                    wrap={"wrap"}
                    gap={"10px"}
                  >
                  </Flex>
                </Center>
              </Box>
            </Flex>
          </Box>
        </Center>
        <Flex
          w={"100%"}
          minH={"120px"}
          alignItems="center"
          justify={"center"}
          bgColor={"#9c3353"}
          mt={"4%"}
        >
          <Flex
            minH={"80px"}
            w={"85%"}
            borderRadius={"12px"}
            shadow={"rgba(0, 0, 0, 0.35) 0px 5px 15px"}
            bgColor={"whitesmoke"}
            alignItems={"center"}
            justifyContent={"space-around"}
          >
            <Text fontSize={"25px"}>
              Need help to setup your free fundraiser?
            </Text>
            <Button
              fontSize={"18px"}
              color={"white"}
              fontWeight="400"
              bg={"#9c3353"}
              borderRadius={"18px"}
              p="25px"
              onClick={handleWhatsAppClick}
            >
              <Flex gap={"4%"} justify="center" alignItems={"center"}>
                <BsTelephone style={{ height: "28px", width: "20%" }} />
                <Text>Request a call</Text>
              </Flex>
            </Button>
          </Flex>
        </Flex>
        <ReviewCard />
      </div>
      <Footer />
    </>
  );
};

export default Home;
