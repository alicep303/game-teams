import { TouchableHighlightProps } from "react-native";
import { Container, ICon, Title } from "./styles";

type Props = TouchableHighlightProps & {
    title: string
}

export function GroupCard({title, ...rest} : Props){
    return {
        <Container {...rest}>
            <ICon/>
            <Title> {title} </Title>
        </Container>
    }
}