import {
  Box,
  Flex,
  Text,
  IconButton,
  Stack,
  Collapse,
  Icon,
  Popover,
  PopoverTrigger,
  PopoverContent,
  useColorModeValue,
  useBreakpointValue,
  useDisclosure,
} from "@chakra-ui/react";
import {
  HamburgerIcon,
  CloseIcon,
  ChevronDownIcon,
} from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Accueil", href: "/" },
  
  { label: "Contact", href: "/contact" },
  { label: "Liens Utiles", href: "#liens-utiles" }, 
];

export default function WithSubnavigation() {
  const { isOpen, onToggle } = useDisclosure();
  const navigate = useNavigate();

  const scrollToLiensUtiles = () => {
    if (window.location.pathname !== "/") {
      navigate("/", { replace: false });
      setTimeout(() => {
        const el = document.getElementById("liens-utiles");
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById("liens-utiles");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Box>
      <Flex
        bg={useColorModeValue("white", "gray.800")}
        color={useColorModeValue("gray.600", "white")}
        minH={"60px"}
        py={{ base: 2 }}
        px={{ base: 4 }}
        borderBottom={1}
        borderStyle={"solid"}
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
            icon={isOpen ? <CloseIcon w={3} h={3} /> : <HamburgerIcon w={5} h={5} />}
            variant={"ghost"}
            aria-label={"Toggle Navigation"}
          />
        </Flex>

        <Flex flex={{ base: 1 }} justify={{ base: "center", md: "start" }}>
          <Text
            textAlign={useBreakpointValue({ base: "center", md: "left" })}
            fontFamily={"heading"}
            color={useColorModeValue("gray.800", "white")}
            cursor={"pointer"}
            fontStyle="italic"
            fontWeight="bold"
            onClick={() => navigate("/")}
          >
            Madhkour Académie
          </Text>

          <Flex flex={1} justify="center" display={{ base: "none", md: "flex" }}>
            <DesktopNav scrollToLiensUtiles={scrollToLiensUtiles} />
          </Flex>
        </Flex>
      </Flex>

      <Collapse in={isOpen} animateOpacity>
        <MobileNav scrollToLiensUtiles={scrollToLiensUtiles} />
      </Collapse>
    </Box>
  );
}

const DesktopNav = ({ scrollToLiensUtiles }) => {
  const linkColor = useColorModeValue("gray.700", "gray.200");
  const popoverContentBgColor = useColorModeValue("white", "gray.800");

  return (
    <Flex gap={150} align="center">
      {NAV_ITEMS.map((navItem) => (
        <Box key={navItem.label}>
          {navItem.label === "Liens Utiles" ? (
            <Text
              cursor="pointer"
              fontSize="md"
              fontWeight={600}
              color={linkColor}
              px={3}
              py={2}
              rounded="md"
              transition="all 0.3s"
              _hover={{
                bg: useColorModeValue("blue.100", "blue.700"),
                color: useColorModeValue("blue.800", "white"),
                transform: "translateY(-2px)",
                boxShadow: "md",
              }}
              onClick={scrollToLiensUtiles}
            >
              {navItem.label}
            </Text>
          ) : (
            <Popover trigger={"hover"} placement={"bottom-start"}>
              <PopoverTrigger>
                <Text
                  as="a"
                  href={navItem.href ?? "#"}
                  fontSize="md"
                  fontWeight={600}
                  color={linkColor}
                  px={3}
                  py={2}
                  rounded="md"
                  transition="all 0.3s"
                  _hover={{
                    bg: useColorModeValue("blue.100", "blue.700"),
                    color: useColorModeValue("blue.800", "white"),
                    transform: "translateY(-2px)",
                    boxShadow: "md",
                  }}
                >
                  {navItem.label}
                </Text>
              </PopoverTrigger>

              {navItem.children && (
                <PopoverContent
                  border={0}
                  boxShadow="2xl"
                  bg={popoverContentBgColor}
                  p={4}
                  rounded="xl"
                  minW="sm"
                  _hover={{ bg: useColorModeValue("gray.50", "gray.700") }}
                  backdropFilter="blur(10px)"
                >
                  <Stack>
                    {navItem.children.map((child) => (
                      <DesktopSubNav key={child.label} {...child} />
                    ))}
                  </Stack>
                </PopoverContent>
              )}
            </Popover>
          )}
        </Box>
      ))}
    </Flex>
  );
};

const DesktopSubNav = ({ label, subLabel, href }) => (
  <Box
    as="a"
    href={href}
    role="group"
    display="block"
    p={2}
    rounded="md"
    transition="all 0.3s"
    _hover={{
      bg: useColorModeValue("blue.50", "blue.900"),
      transform: "translateX(4px)",
    }}
  >
    <Stack direction="row" align="center">
      <Box>
        <Text
          transition="all 0.3s"
          _groupHover={{ color: useColorModeValue("blue.600", "blue.300") }}
          fontWeight={500}
        >
          {label}
        </Text>
        {subLabel && (
          <Text fontSize="sm" color={useColorModeValue("gray.500", "gray.400")}>
            {subLabel}
          </Text>
        )}
      </Box>
    </Stack>
  </Box>
);



const MobileNav = ({ scrollToLiensUtiles }) => (
  <Stack bg={useColorModeValue("white", "gray.800")} p={4} display={{ md: "none" }}>
    {NAV_ITEMS.map((navItem) => (
      <MobileNavItem key={navItem.label} {...navItem} scrollToLiensUtiles={scrollToLiensUtiles} />
    ))}
  </Stack>
);

const MobileNavItem = ({ label, children, href, scrollToLiensUtiles }) => {
  const { isOpen, onToggle } = useDisclosure();

  if (label === "Liens Utiles") {
    return (
      <Text
        cursor="pointer"
        fontWeight={600}
        color={useColorModeValue("gray.600", "gray.200")}
        onClick={scrollToLiensUtiles}
        py={2}
      >
        {label}
      </Text>
    );
  }

  return (
    <Stack spacing={4} onClick={children && onToggle}>
      <Box py={2} as="a" href={href ?? "#"}>
        <Text fontWeight={600} color={useColorModeValue("gray.600", "gray.200")}>
          {label}
        </Text>
        {children && <Icon as={ChevronDownIcon} w={6} h={6} />}
      </Box>
      {children && (
        <Collapse in={isOpen} animateOpacity>
          <Stack mt={2} pl={4} borderLeft={1} borderStyle={"solid"} align={"start"}>
            {children.map((child) => (
              <Box key={child.label} py={2} as="a" href={child.href}>
                {child.label}
              </Box>
            ))}
          </Stack>
        </Collapse>
      )}
    </Stack>
  );
};
