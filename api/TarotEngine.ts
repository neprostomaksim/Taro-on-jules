import tarotData from './tarot_data.json';

export interface Card {
  id: number;
  name: string;
  name_en: string;
  type: string;
  upright: string;
  reversed: string;
  love: string;
  career: string;
}

export interface DrawnCard extends Card {
  isReversed: boolean;
}

export class TarotEngine {
  private deck: Card[];

  constructor() {
    this.deck = tarotData as Card[];
  }

  // Draw a specific number of random cards
  public drawCards(count: number): DrawnCard[] {
    const shuffled = [...this.deck].sort(() => 0.5 - Math.random());
    const drawn = shuffled.slice(0, count);
    
    return drawn.map(card => ({
      ...card,
      isReversed: Math.random() > 0.5 // 50% chance of being reversed
    }));
  }

  // Interpret a single card based on context
  public interpretCard(card: DrawnCard, context: 'general' | 'love' | 'career' = 'general'): string {
    let meaning = card.isReversed ? card.reversed : card.upright;
    
    if (context === 'love') {
      meaning = `${meaning} В контексте любви: ${card.love}`;
    } else if (context === 'career') {
      meaning = `${meaning} В контексте карьеры: ${card.career}`;
    }
    
    return `${card.name} (${card.isReversed ? 'Перевернутая' : 'Прямая'}): ${meaning}`;
  }

  // Spread Interpretations
  public getDailyCard(): { card: DrawnCard, interpretation: string } {
    const cards = this.drawCards(1);
    const card = cards[0];
    return {
      card,
      interpretation: this.interpretCard(card, 'general')
    };
  }

  public getPastPresentFuture(): { cards: DrawnCard[], interpretation: string } {
    const cards = this.drawCards(3);
    const interpretation = `
Прошлое: ${this.interpretCard(cards[0])}
Настоящее: ${this.interpretCard(cards[1])}
Будущее: ${this.interpretCard(cards[2])}
    `.trim();
    return { cards, interpretation };
  }
}
