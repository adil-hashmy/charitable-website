import {
  Box,
  Flex,
  Image,
  Text,
  Tabs,
  TabList,
  Tab,
  TabPanel,
  TabPanels,
  Heading,
  Input,
  Center,
  Button,
} from "@chakra-ui/react";
import React, {useEffect, useState} from "react";
import Footer from "../components/Footer";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log("Email sent successfully");
        // Optionally, display a success message to the user
      } else {
        console.log("Failed to send email");
        // Optionally, display an error message to the user
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div>
        <Box h={"380px"} color={"whitesmoke"} bgColor={"#9c3353"}>
          <Box>
            <Flex justifyContent={"space-around"} wrap={"wrap"}>
              <Box mt={"9%"} textAlign={"start"}>
                <Text fontSize={"30px"} as={"b"}>
                  Contact us
                </Text>
                <Text mt={"3%"} fontSize={"20px"}>
                  We are here to help you and answer any questions you may
                  <br /> have. Here is how to reach us!
                </Text>
              </Box>
              <Box mt={"3%"}>
                <Image src="https://i0.wp.com/pages.milaap.org/wp-content/uploads/2022/01/Contact_illustration.png?w=328&ssl=1" />
              </Box>
            </Flex>
          </Box>
        </Box>
        <Box w={"70%"} m={"auto"} mt={"5%"}>
          <Tabs isLazy>
            <TabList gap={"30%"}>
              <Tab
                _selected={{ color: "#9c3353", textDecor: "underline" }}
                fontSize={"25px"}
              >
                PAKISTAN
              </Tab>
            </TabList>
            <TabPanels>
              <TabPanel textAlign={"start"}>
                <Text mt={"2%"} mb={"2%"}>
                  Charitable
                  Lahore, Punjab, Pakistan 54000
                </Text>
                <a
                  style={{ color: "#9c3353" }}
                  href="https://mail.google.com/mail/?view=cm&fs=1&tf=1&su=&body=&to=feedback@milaap.org"
                >
                  fa19-bse-110@cuilahore.edu.pk
                </a>
                <Box mt={"1%"} color={"#9c3353"}>
                  +923481013144
                </Box>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
        <form onSubmit={handleSubmit}>
        <Box w={"80%"} m={"auto"} mt={"5%"} textAlign={"start"}>
          <Heading fontSize={"30px"}>Let us know what you think</Heading>
          <Center>
            <Input mt={"3%"} mr={"2%"} type="text" name="name" value={formData.name} onChange={handleChange} placeholder={"Name"} />
            <Input mt={"3%"} type="email" name="email" value={formData.email} onChange={handleChange} placeholder={"Email address"} />
          </Center>
          <Center>
            <Input
              mt={"3%"}
              h={"200px"}
              type={"textarea"}
              name="message" value={formData.message} onChange={handleChange}
              placeholder={
                "You can type any suggestions or queries you might have. Let us help you!"
              }
            />
          </Center>
          <Button
            mt={"4%"}
            h={"50px"}
            color={"white"}
            fontSize={"20px"}
            w="18%"
            type="submit"
            bgColor={"#9c3353"}
          >
            Send
          </Button>
        </Box>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;
