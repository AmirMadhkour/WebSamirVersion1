import React, { useContext } from "react";
import {
  Box,
  Flex,
  Stack,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Button,
  Heading,
  useToast,
  Icon,
  Link,
} from "@chakra-ui/react";
import { Helmet } from "react-helmet-async";
import Lottie from "lottie-react";
import { FaWhatsapp } from "react-icons/fa6";
import ContactContext from "../component/ContactContext";
import Navbar from "../shared/Navbar";
import contactLottie from "../shared/lottie/Contact Us.json";

export default function Contact() {
  const { form, sendEmail } = useContext(ContactContext);
  const toast = useToast();

  const handleSendEmail = (e) => {
    sendEmail(e, () => {
      toast({
        title: "Message envoyé",
        description: "Votre message a été envoyé avec succès !",
        status: "success",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      });
    });
  };

  return (
    <>
      <Helmet>
        <title>Madhkour Académie - Contact</title>
        <meta
          name="description"
          content="Contactez l'Académie Samir Madhkour pour poser vos questions ou envoyer un message."
        />
        <meta
          name="keywords"
          content="Contact, Mathématiques, Académie Samir Madhkour, Exercices, Livres, Tunisie"
        />
        <meta name="author" content="Samir Madhkour" />
        <meta property="og:title" content="Madhkour Académie - Contact" />
        <meta
          property="og:description"
          content="Envoyez un message à l'Académie Samir Madhkour."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="fixed top-0 left-0 w-full z-10">
        <Navbar />
      </div>

      <Flex
        minH="100vh"
        bgGradient="linear(to-r, teal.400, blue.500)"
        align="center"
        justify="center"
        p={6}
        flexDirection={{ base: "column", md: "row" }}
        gap={10}
      >
        {/* Lottie Animation on the left */}
        <Box w={{ base: "100%", md: "300px" }} mb={{ base: 6, md: 0 }}>
          <Lottie animationData={contactLottie} loop />
        </Box>

        {/* Contact Form */}
        <Box
          bg="white"
          p={8}
          rounded="xl"
          shadow="lg"
          w={{ base: "100%", md: "500px" }}
        >
          <Heading fontSize="2xl" mb={6}>
            Envoyer un message
          </Heading>
          <form ref={form} onSubmit={handleSendEmail}>
            <Stack spacing={4}>
              <FormControl id="name">
                <FormLabel>Nom complet</FormLabel>
                <Input
                  type="text"
                  name="name"
                  placeholder="Entrez votre nom complet"
                  required
                />
              </FormControl>

              <FormControl id="email">
                <FormLabel>Email</FormLabel>
                <Input
                  type="email"
                  name="user_email"
                  placeholder="Entrez votre email"
                  required
                />
              </FormControl>

              <FormControl id="message">
                <FormLabel>Message</FormLabel>
                <Textarea
                  name="message"
                  placeholder="Entrez votre message"
                  rows={6}
                  required
                />
              </FormControl>

              <Button
                type="submit"
                colorScheme="blue"
                bg="#4758F2"
                color="white"
                py={3}
                borderRadius="md"
                _hover={{ bg: "#3745C2" }}
              >
                Envoyer
              </Button>

              {/* WhatsApp small green box */}
              <Link
                href="https://wa.me/56103009" // replace with your WhatsApp number
                isExternal
                mt={3}
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                bg="green.500"
                color="white"
                fontWeight="bold"
                py={2}
                borderRadius="md"
                _hover={{ bg: "green.600" }}
              >
                <Icon as={FaWhatsapp} w={5} h={5} mr={2} /> WhatsApp
              </Link>
            </Stack>
          </form>
        </Box>
      </Flex>
    </>
  );
}
