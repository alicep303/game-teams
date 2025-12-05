import { BackButtom, BackIcon, Container, Logo } from "./styles";

import logoGame from '@assets/Logo.png'

type Props = {
    showBackButton?: boolean
}

export function Header({showBackButton = false} : Props){
    return(
    <Container>
        {
            showBackButton &&
            <BackButtom>
            <BackIcon/>
         </BackButtom>
        }
        
        <Logo source={logoGame}/>
    </Container>
    )
}