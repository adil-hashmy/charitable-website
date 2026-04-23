import {
  Flex,
  Box,
  FormControl,
  Input,
  InputGroup,
  HStack,
  InputRightElement,
  Stack,
  Button,
  Text,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import axios from 'axios'

const Login = () => {

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loginStatus, setLoginStatus] = useState({
    message: '',
    error: false,
  });


  const handleLogin = (e) => {
    e.preventDefault();

    axios
      .post('/login', { email, password })
      .then((response) => {
        // Handle successful login
        const authHeader = response.headers["authorization"];
        const jwtToken = authHeader.split(" ")[1];

        sessionStorage.setItem("jwtToken", jwtToken);
        localStorage.setItem("userData", JSON.stringify(response.data.user));

        setLoginStatus({ message: 'Login successful', error: false });
        navigate('/')
      })
      .catch((error) => {
        // Handle login error
        setLoginStatus({ message: 'Login failed. Please check your credentials.', error: true });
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
          <Stack w="110px" h="110px" marginLeft={8}>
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
                src="charitable_logo.png"
              />
            </box>
            <Stack w="190px" h="110px" style={{ marginLeft: "-30px" }}>
              <h1 style={{ fontSize: "19px" }}>Welcome to Charitable,</h1>
              <h6 style={{ fontSize: "13px", color: "grey", marginTop: "1px" }}>
                Pakistan's largest crowdfunding site
              </h6>
            </Stack>
          </Stack>

          <Stack
            style={{ marginLeft: "300px", marginTop: "50px" }}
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
              <h1
                style={{
                  color: "grey",
                  size: "20px",
                  margin: "-45px auto 20px",
                }}
              >
                Quickly login using
              </h1>

            </box>

            <form onSubmit={handleLogin}>
              <Stack pt={8}>
                <FormControl id="email">
                  <InputGroup>
                    <Input
                      type="email"
                      variant="flushed"
                      placeholder="Email ID"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </InputGroup>
                </FormControl>
              </Stack>
              <Stack pt={7}>
                <FormControl id="password" isRequired>
                  <InputGroup>
                    <Input
                      type={showPassword ? "text" : "password"}
                      variant="flushed"
                      placeholder="Password"
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)} />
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
                  Login
                </Button>
              </Stack>
            </form>
            <Stack pt={2}>
              <Text align={"center"} style={{ color: "#9C3353" }}>
                Forgot Password?
              </Text>
            </Stack>

            <Stack pt={6}>
              <Text align={"center"}>
                New to Charitable? Sign up now, it’s quick & free{" "}
                <Link to="/Signup">
                  <Button
                    size="md"
                    borderRadius="33px"
                    style={{ backgroundColor: "#9C3353" }}
                    color="white"
                  >
                    Signup
                  </Button>
                </Link>
              </Text>
            </Stack>
          </Stack>
        </HStack>
      </Box>
    </Flex>
  );
};

export default Login;
