import {
  Flex,
  Box,
  FormControl,
  useToast,
  Input,
  InputGroup,
  HStack,
  InputRightElement,
  Stack,
  Button,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import * as types from "./../store/AuthReducer/actionTypes";
import { useState } from "react";
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { register } from "../store/AuthReducer/actions";
import axios from 'axios';

export default function Signup() {

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fname: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Send the form data to the signup endpoint
    axios.post('/signup', formData)
      .then((response) => {
        console.log(response.data);
        navigate('/successfulSignup');
        // Do something with the successful response
      })
      .catch((error) => {
        console.error(error.response.data);
        // Do something with the error response
      });
  };

  return (
    <Flex
      minH={"100vh"}
      align={"center"}
      justify={"center"}
      style={{ backgroundColor: "#9C3353" }}
    >
      <Box
        w="1070px"
        h="560px"
        style={{ marginLeft: "10px" }}
        rounded={"lg"}
        bg={useColorModeValue("white", "gray.700")}
        boxShadow={"lg"}
        p={10}
      >
        <HStack spacing="34px">
          <Stack w="110px" h="110px" marginLeft={20}>
            <box
              w="110px"
              h="150px"
              style={{
                backgroundColor: "white",
                borderRadius: "50%",
                padding: "15px",
                marginLeft: "10px",
              }}
            >
              <img
                alt="img"
                src="./charitable_logo.png"
              />
            </box>
            <Stack w="290px" h="110px" style={{ marginLeft: "-70px" }}>
              <h1 style={{ fontSize: "19px" }}>Welcome to Charitable,</h1>
              <h6 style={{ fontSize: "13px", color: "grey", marginTop: "1px" }}>
                Pakistan' largest crowdfunding site
              </h6>
            </Stack>
          </Stack>

          <Stack
            style={{ marginLeft: "300px", marginTop: "5px" }}
            spacing="34px"
          >
            <box
              style={{
                height: "30px",
                width: "310px",
                marginLeft: "40px",
                marginTop: "-10px",
              }}
            >
              <h1 style={{ color: "grey", size: "20px" }}>
                Sign up & manage fundraisers, donations & more
              </h1>
            </box>

            <form onSubmit={handleSubmit}>

              <Stack pt={3}>
                <FormControl id="fname">
                  <Input
                    type="text"
                    name="fname"
                    variant="flushed"
                    placeholder="Full Name"
                    value={formData.lname}
                    onChange={handleChange}
                  />
                </FormControl>
              </Stack>

              <Stack pt={3}>
                <FormControl id="email">
                  <Input
                    type="email"
                    name="email"
                    variant="flushed"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </FormControl>
              </Stack>

              <Stack pt={3}>
                <FormControl id="phone">
                  <Input
                    type="text"
                    name="phone"
                    variant="flushed"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </FormControl>
              </Stack>

              <Stack pt={3}>
                <FormControl id="password" isRequired>
                  <InputGroup>
                    <Input
                      type={showPassword ? "text" : "password"}
                      variant="flushed"
                      placeholder="Password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    <InputRightElement h={"full"}>
                      <Button
                        variant={"ghost"}
                        onClick={() =>
                          setShowPassword((showPassword) => !showPassword)
                        }
                      >
                        {showPassword ? <ViewIcon /> : <ViewOffIcon />}
                      </Button>
                    </InputRightElement>
                  </InputGroup>
                </FormControl>
              </Stack>

              <Stack pt={3}>
                <FormControl id="confirmPassword" isRequired>
                  <InputGroup>
                    <Input
                      type={showPassword ? "text" : "password"}
                      variant="flushed"
                      placeholder="Confirm Password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                    <InputRightElement h={"full"}>
                      <Button
                        variant={"ghost"}
                        onClick={() =>
                          setShowPassword((showPassword) => !showPassword)
                        }
                      >
                        {showPassword ? <ViewIcon /> : <ViewOffIcon />}
                      </Button>
                    </InputRightElement>
                  </InputGroup>
                </FormControl>
              </Stack>

              <Stack spacing={10} pt={10}>
                <Button
                  type="submit"
                  style={{ backgroundColor: "#9C3353" }}
                  borderRadius="33px"
                  loadingText="Submitting"
                  size="lg"
                  bg={"pink.700"}
                  color={"white"}
                  _hover={{
                    bg: "pink.500",
                  }}
                >
                  Sign up
                </Button>
              </Stack>
            </form>

            <Stack pt={3}>
              <Text align={"center"}>
                <Link to="/Login">
                  Already signed up with Charitable?{" "}
                  <Button
                    size="md"
                    borderRadius="33px"
                    style={{ backgroundColor: "#9C3353" }}
                    color="white"
                  >
                    Login
                  </Button>
                </Link>
              </Text>
            </Stack>
          </Stack>
        </HStack>
      </Box>
    </Flex>
  );
}
