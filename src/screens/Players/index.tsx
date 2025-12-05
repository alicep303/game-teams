import { Header } from "@components/Header";
import { Container, Form } from "./styles";
import { Highlight } from "@components/Highlight";
import { ButtonIcon } from "@components/ButtonIcon";
import { PlusIcon } from "phosphor-react-native";
import { Input } from "@components/Input";

export function Players() {
    return (
        <Container>
            <Header showBackButton />
            <Highlight
            title="Nome da turma"
            Subtitle="Aicionar a galera e separar os times"
            />
            <Form>
                <Input placeholder="Nome do participante"/>
                <ButtonIcon icon={PlusIcon} type="SECONDARY"/>
            </Form>
        </Container>
    )
}