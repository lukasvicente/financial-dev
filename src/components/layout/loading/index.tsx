import { Spinner, VStack, Text, Center} from "@chakra-ui/react"

const Loading = () => {
  return (
    <Center colorPalette="teal">
      <VStack>
        <Spinner color="colorPalette.600" />
        <Text color="colorPalette.600">Loading...</Text>
      </VStack>
    </Center>
  )
}

export default Loading;