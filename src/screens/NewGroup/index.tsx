

import { Header } from "@components/Header";
import { Highlight } from "@components/Highlight";
import { Button } from "@components/Button";
import { Input } from "@components/Input";

import { Container, Content, Icon } from "./styles";

export function NewGroup(){
 

    return(
        <Container>
            <Header showBackButton/>
            <Content>
                <Icon />
                <Highlight 
                title="Nova turma"
                Subtitle="Crie uma turma para adicionar pessoas"
                />

                <Input  placeholder="Cadastre uma turma"/>
                <Button title="Criar" style={{marginTop: 15}}/>
            </Content>
        </Container>
    )
}