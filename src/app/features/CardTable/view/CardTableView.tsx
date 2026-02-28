import { View,FlatList } from "react-native";
import { Card } from "../model/value-object/Card";
import { useEffect, useMemo, useState } from "react";
import { CardTablePresenter } from "../presenter/CardTablePresenter";
import PlayingCard from "../../../shared/ui/PlayingCard/PlayingCard";


const suitToSymbol: Record<Card["suit"], "♠" | "♥" | "♦" | "♣"> = {
    spades: "♠",
    hearts: "♥",
    diamonds: "♦",
    clubs: "♣",
}

export default function CardTableView(){

    const presenter = useMemo(()=> new CardTablePresenter,[])
    const [deck,setDeck] = useState<Card[]>([])

    useEffect(()=>{
        setDeck(presenter.init())
    },[presenter])

    return(
        <View style={{ flex: 1, padding: 16 }}>
            <FlatList
                data={deck}
                keyExtractor={(c,idx)=>`${c.rank}--${c.suit}--${idx}`}
                numColumns={4}
                columnWrapperStyle={{gap:12}}
                contentContainerStyle={{gap:12}}
                renderItem={({item})=>(
                    <PlayingCard
                        rank={item.rank}
                        suit={suitToSymbol[item.suit]}
                    />
                )}
            />
        </View>
    )
}