import { HoverCard,Link, Portal, Box  } from "@chakra-ui/react";


interface IPropsShowHoverCard{
    children: React.ReactNode,
    content: string,
}

export default function ShowHoverCard({children, content, ...rest} : IPropsShowHoverCard ){
    
    return(
        <HoverCard.Root {...rest} size="sm" positioning={{ placement: "top" }}>
            <HoverCard.Trigger asChild>
                <Link href="#"> {children}  </Link>
            </HoverCard.Trigger>
            <Portal>
                <HoverCard.Positioner>
                <HoverCard.Content maxWidth="240px">
                    <HoverCard.Arrow />
                        <Box>
                        {content}
                        </Box>
                </HoverCard.Content>
                </HoverCard.Positioner>
            </Portal>
        </HoverCard.Root>

 )
}