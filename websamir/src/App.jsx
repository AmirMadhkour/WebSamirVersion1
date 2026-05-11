import { Routes, Route } from "react-router-dom";
import { ChakraProvider, Box } from "@chakra-ui/react";
import Contact from "./pages/Contact";
import "./App.css"
import WelcomePage from "./pages/WelcomePage";
import { ContactProvider } from "./component/ContactContext";
import { WelcomePageProvider } from "./component/WelcomePageContext";


export default function App() {
  return (
    <Box paddingTop="50px">
      <ChakraProvider>
        <ContactProvider>

          <WelcomePageProvider>
            <Routes>
              <Route path="/" element={<WelcomePage />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>


          </WelcomePageProvider>

        </ContactProvider>
      </ChakraProvider>
    </Box>
  );
}
