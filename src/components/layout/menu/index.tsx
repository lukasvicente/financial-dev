import {
  Text,
  VStack,
  Icon,
  Flex
} from "@chakra-ui/react";

import { FiHome, FiRefreshCcw 
} from "react-icons/fi";
import { Link } from 'react-router-dom';

const menuItems = [
  { icon: FiHome, label: "Dashboard", href: '/'},
  { icon: FiRefreshCcw, label: "Lançamentos", href: '/transaction' }
];

export default function Menu() {

  return (
    <VStack align="stretch" spaceY={1}>
      {menuItems.map((item) => (
        <ItemsMenu icon={item.icon} label={item.label} href={item.href} />
      ))}
    </VStack>
  );
}

const ItemsMenu = ({ icon, label, href }: any) => {
  return (
    <Link
      to={href}
     
    >
      <Flex  
        _hover={{ textDecoration: 'none', bg: 'gray.700', color: 'white' }}
        p={3}
        borderRadius="md"
        display="flex"
        alignItems="center"
      >
      <Icon as={icon} mr={3} />
      <Text>{label}</Text>
      </Flex>
    </Link>
  );
};