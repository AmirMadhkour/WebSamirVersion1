import {
  Box,
  Center,
  Heading,
  Text,
  Stack,
  Button,
  useColorModeValue,
} from "@chakra-ui/react";

import pdfserie from "../assets/Série coniques avec résumé du cours.pdf"

export default function Card({ title, description , fichierpdf  }) {


  const DownloadPdf = () => {
    const link = document.createElement("a");
    link.href = pdfserie;
    link.download = title + ".pdf"; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Center py={6}>
      <Box
        maxW={"445px"}
        w={"full"}
        bg={useColorModeValue("white", "gray.900")}
        boxShadow={"2xl"}
        rounded={"md"}
        p={6}
        overflow={"hidden"}
      >  
        <Stack>
          <Heading color={useColorModeValue("gray.700", "white")} fontSize={"2xl"} fontFamily={"body"}>
            {title}
          </Heading>
          <Text color={"gray.500"}>{description}</Text>
        </Stack>
        <Button onClick={DownloadPdf} colorScheme="yellow" mt={4} width="full">
          Telecharger
        </Button>
      </Box>
    </Center>
  );
}
