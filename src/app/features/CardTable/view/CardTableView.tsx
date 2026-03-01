import { View,FlatList } from "react-native";
import { Card } from "../model/value-object/Card";
import { useEffect, useMemo, useState } from "react";
import { CardTablePresenter } from "../presenter/CardTablePresenter";
import PlayingCard from "../../../shared/ui/PlayingCard/PlayingCard";
import BottomScreenLayout from "../../../shared/ui/layouts/BottomScreenLayout";
import BottomActionBar from "../../../shared/ui/layouts/BottomActionBar";


const suitToSymbol: Record<Card["suit"], "♠" | "♥" | "♦" | "♣"> = {
    spades: "♠",
    hearts: "♥",
    diamonds: "♦",
    clubs: "♣",
}

export default function CardTableView(){

    console.log("BottomScreenLayout:", BottomScreenLayout)
    console.log("BottomActionBar:", BottomActionBar)
    console.log("PlayingCard:", PlayingCard)
    const presenter = useMemo(()=> new CardTablePresenter,[])
    const [deck,setDeck] = useState<Card[]>([])

    const [message, setMessage] = useState("Ready")

    const actions = [
       // { label: "Shuffle", variant: "secondary" as const, onPress: () => setMessage(presenter.shuffle()) },
        //{ label: "Deal", variant: "primary" as const, onPress: () => setMessage(presenter.deal()) },
        { label: "Fold", variant: "primary" as const, onPress: () => presenter.init()},
    ]

    useEffect(()=>{
        setDeck(presenter.init())
    },[presenter])

    return(
        <BottomScreenLayout bottomBar={<BottomActionBar actions={actions}/>}>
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
        </BottomScreenLayout>
    )
}