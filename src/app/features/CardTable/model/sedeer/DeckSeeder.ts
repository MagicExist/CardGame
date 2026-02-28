import { Card } from "../value-object/Card";
import { CardFactory } from "../factory/CardFactory";

export type SeedOptions = {
    shuffle?:boolean,
}

export const DeckSeeder = {
    seedFullDeck(options: SeedOptions = {}):Card[]{
        const deck = CardFactory.CreateFullDeck()
        return options ? shuffle(deck) : deck
    }
}

function shuffle<T>(arr:T[]): T[]{
    const copy = [...arr]
    for(let i = copy.length-1;i>0;i--){
        const shufflePosition = Math.floor(Math.random() * (i+1));
        [copy[i],copy[shufflePosition]] = [copy[shufflePosition], copy[i]]
    }
    return copy
}