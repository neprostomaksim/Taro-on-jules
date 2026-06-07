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
export declare class TarotEngine {
    private deck;
    constructor();
    drawCards(count: number): DrawnCard[];
    interpretCard(card: DrawnCard, context?: 'general' | 'love' | 'career'): string;
    getDailyCard(): {
        card: DrawnCard;
        interpretation: string;
    };
    getPastPresentFuture(): {
        cards: DrawnCard[];
        interpretation: string;
    };
}
//# sourceMappingURL=TarotEngine.d.ts.map