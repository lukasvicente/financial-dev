import Header from "../header";
import Menu from "../menu";
import {
  Box,
  Flex,
  Text,
  VStack,
} from "@chakra-ui/react";

import IPropsContainer from "@/components/types";

export default function Container({ children } : IPropsContainer) {

  return (
    <Flex h="100vh" overflowY="auto">
      <Box w="250px" bg={'gray.100'} p={4} shadow="md"  >
        <VStack align="start" spaceY={1}>
          <Text fontSize="2xl" fontWeight="bold" mb={6}>Gestão Financeira</Text>
        </VStack>
        <Menu />
      </Box>
      <Flex direction="column" flex="1">
        <Header />
        <Flex  h="100vh" overflowY="auto" p={6} direction="column" gap={6}>
          <Box>
            {children}
          </Box>
        </Flex>
      </Flex>
    </Flex>
  );
}
