import {
    Flex,
    Text,
    HStack
} from "@chakra-ui/react";
 
export default function Header() {
  
    return (
 
        <Flex
        as="header"
        bg={'white'}
        p={4}
        shadow="sm"
        justify="space-between"
        align="center"
        >
            <Text fontSize="xl" fontWeight="bold">Painel Administrativo</Text>
            <HStack spaceX={3}>
                <Text>Bem-vindo!</Text>
            </HStack>
        </Flex>
    );
}
 