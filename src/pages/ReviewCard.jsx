import { Box, Flex, Image, Text } from "@chakra-ui/react";
import React from "react";

const ReviewCard = () => {
  return (
    <div>
      <Box>
        <Text fontSize={"25px"} mt={"6%"} mb={"3%"}>
          What people are saying about Charitable
        </Text>
      </Box>
      <Box w={"60%"} m={"auto"} mb={"3%"}>
        <Flex>
          <Box
            mr={"-6%"}
            h={"210px"}
            zIndex={1}
            opacity={1}
            w={"250px"}
            boxShadow="dark-lg"
            bg="white"
            mt={"6%"}
          >
            <Box>
              <br />
              <Image
                src="./charitable_logo.png"
                h={"100px"}
                w={"100px"}
                border={"1px solid #9c3353"}
                borderRadius={"50%"}
                m={"auto"}
              />
            </Box>
            <Box w={"80%"} m={"auto"}>
              <Text>Maaz Shahbaz</Text>
              <Flex justifyContent={"space-around"}>
                <Text fontSize={"xs"} mt={"4%"}>
                  fa19-bse-024@cuilahore.edu.pk
                </Text>
              </Flex>
            </Box>
          </Box>
          <Box
            h={"240px"}
            w={"100%"}
            m={"auto"}
            mt={"4%"}
            bg="white"
            zIndex={0}
            boxShadow="dark-lg"
            textAlign={"justify"}
          >
            <Text w={"68%"} float={"right"} mr={"6%"} mt={"5%"}>
              I've an incredible experience with Charitable as a first-time
              fund-raiser. They have been patient, competent and efficient. And
              that lead me to leave them a tip-amount that someone else eould
              have had to set up a small fundraiser.
            </Text>
          </Box>
        </Flex>
      </Box>
    </div>
  );
};

export default ReviewCard;
