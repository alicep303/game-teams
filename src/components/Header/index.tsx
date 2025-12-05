import { BackButtom, BackIcon, Container, Logo } from "./styles";

import logoGame from '@assets/Logo.png'

export function Header(){
    return(
    <Container>
        <BackButtom>
            <BackIcon/>
        </BackButtom>
        <Logo source={logoGame}/>
    </Container>
    )
}