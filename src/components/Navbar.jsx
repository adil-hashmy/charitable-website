import {
  Box,
  Flex,
  IconButton,
  Button,
  HStack,
  Stack,
  useColorModeValue,
  Image,
  Icon,
  useDisclosure,
} from "@chakra-ui/react";
import { useNavigate, Link } from "react-router-dom";
import { HamburgerIcon, CloseIcon } from "@chakra-ui/icons";
import React from "react";


export default function Navbar() {

  const isLoggedIn = !!localStorage.getItem("userData");
  const navigate = useNavigate();

  const userDataString = localStorage.getItem("userData");
  const userData = JSON.parse(userDataString);

  const handleLogout = () => {
    localStorage.removeItem("userData");
    navigate('/')
    // Perform any other logout actions
  };

  const handleClick = () => {
    navigate('/fundraiser')
  }
  const { isOpen, onToggle, onOpen, onClose } = useDisclosure();

  return (
    <Box
      width={"100%"}
      zIndex={"sticky"}
      marginBottom={"40px"}
      position={"fixed"}
      top={0}
      left={0}
      right={0}
    >
      <Flex
        bg={useColorModeValue("white", "gray.800")}
        color={useColorModeValue("gray.600", "white")}
        minH={"90px"}
        py={{ base: 2 }}
        px={{ base: 4 }}
        borderBottom={"none"}
        boxShadow={"0 0 30px 0 rgb(156 51 83 / 20%);"}
        paddingRight="35px"
        paddingLeft="35px"
        borderStyle={"solid"}
        margin={"-10px 0 -5px 0"}
        paddingBottom={"-8px"}
        borderColor={useColorModeValue("gray.200", "gray.900")}
        align={"center"}
      >
        <Flex
          flex={{ base: 1, md: "auto" }}
          ml={{ base: -2 }}
          display={{ base: "flex", md: "none" }}
        >
          <IconButton
            onClick={onToggle}
            icon={
              isOpen ? <CloseIcon w={3} h={3} /> : <HamburgerIcon w={5} h={5} />
            }
            variant={"ghost"}
            aria-label={"Toggle Navigation"}
          />
        </Flex>
        <Flex
          flex={{ base: 1 }}
          justify={{ base: "center", md: "start" }}
          align={"center"}
        >
          <Link to="/">
            <Image
              height="40px"
              src="./charitable_logo.png"
            />
          </Link>

          <Flex
            display={{ base: "none", md: "none", lg: "flex" }}
            justify="space-evenly"
            height={"70px"}
            ml={10}
          >
            <DesktopNav />
          </Flex>
        </Flex>

        <HStack
          height={"70px"}
          maxWidth="fit-content"
          justify="end"
          spacing={"20"}
          align={"center"}
          flex="1"
          p="0 10px"
        >
          <Button
            display={"flex"}
            justifyContent="center"
            alignItems={"center"}
            fontSize={"18px"}
            height={"45px"}
            borderRadius={"50px"}
            width={"230px"}
            cursor={"pointer"}
            fontWeight={400}
            color={"white"}
            bg={"#9c3353"}
            _hover={{
              boxShadow:
                "0 3px 3px 0 rgb(0 0 0 / 14%), 0 1px 7px 0 rgb(0 0 0 / 12%), 0 3px 1px -1px rgb(0 0 0 / 20%)",
            }}
            onClick={(handleClick)}
          >
            Start a Fundraiser
          </Button>
          <Box>
            <div>
              {isLoggedIn ? (
                <>
                  <div class="btn-group">
                    {/* <Icon
                      stroke="rgb(156, 51, 82)"
                      strokeWidth="1.5"
                      as={HiOutlineUserCircle}
                      w={"40px"}
                      h={"40px"}
                    /> */}
                    <button type="button" class="btn btn-danger">{userData.name}</button>
                    <button type="button" class="btn btn-danger dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false">
                      <span class="visually-hidden">Toggle Dropdown</span>
                    </button>
                    <ul class="dropdown-menu">
                      <li><Link class="dropdown-item" to="/userProfile">Profile</Link></li>
                      <li><hr class="dropdown-divider" /></li>
                      <li><Link class="dropdown-item" to="/" onClick={handleLogout}>Logout</Link></li>
                    </ul>
                  </div>
                </>
              ) : (
                <>
                  <Link className="btn btn-outline-primary mx-3" to="/login">
                    Login
                  </Link>
                  <Link className="btn btn-outline-primary" to="/signup">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </Box>
        </HStack>
      </Flex>

    </Box>
  );
}

const DesktopNav = () => {

  const NAV_ITEMS = [
    {
      label: "Home",
      to: "/",
    },
    {
      label: "Donate",
      to: "/donate",
    },
    {
      label: "Fundraiser",
      to: localStorage.getItem("userData") ? "/fundraiser" : "/login",
    },
    {
      label: "NGO",
      to: "/ngo",
    },
    {
      label: "Contact Us",
      to: "/contactUs",
    },
    {
      label: "Addition",
      to: "/Addition",
    },
  ];

  const linkColor = useColorModeValue("gray.600", "gray.200");

  return (
    <Stack direction={"row"} spacing={7} align={"center"} height={"70px"}>
      {NAV_ITEMS.map((navItem) => (
        <Box
          bg={"white"}
          height={"70px"}
          align={"center"}
          color={linkColor}
          cursor="pointer"
          padding={"20px 5px 0px 5px"}
          _hover={{
            textDecoration: "none",
            height: "70px",
            align: "center",
            color: "white",
            bg: "#9c3353",
          }}
          key={navItem.label}
        >
          <Box
            p={2}
            fontSize={"16px"}
            fontWeight={400}
            _hover={{
              textDecoration: "none",
              color: "white",
            }}
          >
            <Link to={navItem.to}>{navItem.label}</Link>
          </Box>
        </Box>
      ))}
    </Stack>
  );
};

