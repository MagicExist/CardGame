import { DeckSeeder } from "../model/sedeer/DeckSeeder";
import { Card } from "../model/value-object/Card";

export class CardTablePresenter {
  private deck: Card[] = [];

  init() {
    this.deck = DeckSeeder.seedFullDeck({ shuffle: true });
    return this.deck;
  }

  getDeck() {
    return this.deck;
  }
}