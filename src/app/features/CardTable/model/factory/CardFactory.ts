import { Card,Rank, Suit } from "../value-object/Card";

const SUITS: Suit[] = ["spades", "hearts", "diamonds", "clubs"];
const RANKS: Rank[] = ["A","K","Q","J","10","9","8","7","6","5","4","3","2"];

export const CardFactory = {
    CreateFullDeck():Card[]{
        const deck:Card[] = []
        for(const suit of SUITS){
            for(const rank of RANKS){
                deck.push({rank,suit})
            }
        }
        return deck
    }
}