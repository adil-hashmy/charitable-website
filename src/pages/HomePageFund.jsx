import {
  Box,
  Text,
  Tabs,
  TabList,
  Tab,
  TabPanel,
  TabPanels,
  Image,
  Center,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import HomeDonate from "../components/HomeDonate.jsx";

const HomePageFund = () => {

  const [category, setCategory] = useState(null);

  useEffect(() => {
    const fetchCategory = async () => {
      const response = await fetch("/api/categories");
      const json = await response.json();

      if (response.ok) {
        setCategory(json);
      }
    };

    fetchCategory();
  }, []);
  return (
    <Box m="auto">
      <Box mt={"12%"} mb={"4%"}>
        <Text as={"b"} fontSize={"22px"}>
          Thousands are fundraising online on Milaap
        </Text>
      </Box>
      <Center>
        <Tabs variant="unstyled" align="center">
          <TabList gap="50px">
            {category && category.map((category) => (
              <Tab
                key={category._id}
                h={"150px"}
                w={"190px"}
                _selected={{ color: "white", bg: "#691a47" }}
                shadow={"rgba(0, 0, 0, 0.35) 0px 5px 15px"}
              >
                <Box>
                  <Image
                    m={"auto"}
                    src="https://cimages.milaap.org/milaap/image/upload/v1656419855/Black_flood_1_gvivow.png"
                    mt={"8%"}
                  />
                  <br />
                  <Text as={"b"}>{category.title}</Text>
                </Box>
              </Tab>
            ))}
            <Tab
              h={"150px"}
              w={"180px"}
              _selected={{ color: "white", bg: "#691a47" }}
              shadow={"rgba(0, 0, 0, 0.35) 0px 5px 15px"}
            >
              <Menu isLazy>
                <MenuButton>
                  <Box>
                    <Image
                      m={"auto"}
                      src="https://assets.milaap.org/assets/home/all-icon-c540de74d815e7275a4bbebda41374b9fc528ba1a5791d71cd28c73ab27fdcd7.png"
                      mt={"8%"}
                    />
                    <br />
                    <Text as={"b"}>Others</Text>
                  </Box>
                </MenuButton>
                <MenuList color={"black"}>
                  {/* MenuItems are not rendered unless Menu is open */}
                  {category &&
                    category.map((workout) => (
                      <MenuItem key={workout._id}>{workout.title}</MenuItem>
                    ))}
                </MenuList>
              </Menu>
            </Tab>
          </TabList>
        </Tabs>
      </Center>
    </Box>
  );
};

export default HomePageFund;