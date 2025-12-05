import { Container, Form, HeaderList, NumberOfPlayers } from "./styles";
import { Highlight } from "@components/Highlight";
import { ButtonIcon } from "@components/ButtonIcon";
import { PlusIcon } from "phosphor-react-native";
import { Input } from "@components/Input";
import { Filter } from "@components/Filter";
import { FlatList } from "react-native";
import { useState } from "react";
import { PlayerCard } from "@components/PlayerCard";
import { ListEmpty } from "@components/ListEmpty";


export function Players() {
    const[team, setTeam] = useState('')
    const[Players, setPlayers] = useState(['thaiur','Neymar','Messi','Cristiano Ronaldo', 'Rafael Sóbis','Figo','Romario','vini jr','ffffff'])
    return (
        <Container>
            <Header showBackButton />
            <Highlight
            title="Nome da turma"
            Subtitle="Aicionar a galera e separar os times"
            />
            <Form>
                <Input placeholder="Nome do participante"/>
                <ButtonIcon icon={PlusIcon}/>
            </Form>

            <HeaderList>
            <FlatList 
                data={['Time A', 'Time B']}       
                keyExtractor={item => item}
                renderItem={({item }) => (
                    <Filter 
                    title={item}
                    isActive={item === team}
                    onPress={() => setTeam(item)}
                    />
                )}    
                horizontal
                />

                <NumberOfPlayers>{Players.length}</NumberOfPlayers>
           </HeaderList>

           <FlatList
           data={Players}
           keyExtractor={item => item}
           renderItem={({item}) => (
            <PlayerCard name={item}/>
           )}

           ListEmptyComponent={() =>(
            <ListEmpy message="não há pessoas nesse time"/>
           )}

           />
        </Container>
    )
}