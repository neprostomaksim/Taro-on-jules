"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TarotEngine = void 0;
const tarot_data_json_1 = __importDefault(require("./tarot_data.json"));
class TarotEngine {
    deck;
    constructor() {
        this.deck = tarot_data_json_1.default;
    }
    // Draw a specific number of random cards
    drawCards(count) {
        const shuffled = [...this.deck].sort(() => 0.5 - Math.random());
        const drawn = shuffled.slice(0, count);
        return drawn.map(card => ({
            ...card,
            isReversed: Math.random() > 0.5 // 50% chance of being reversed
        }));
    }
    // Interpret a single card based on context
    interpretCard(card, context = 'general') {
        let meaning = card.isReversed ? card.reversed : card.upright;
        if (context === 'love') {
            meaning = `${meaning} В контексте любви: ${card.love}`;
        }
        else if (context === 'career') {
            meaning = `${meaning} В контексте карьеры: ${card.career}`;
        }
        return `${card.name} (${card.isReversed ? 'Перевернутая' : 'Прямая'}): ${meaning}`;
    }
    // Spread Interpretations
    getDailyCard() {
        const card = this.drawCards(1)[0];
        return {
            card,
            interpretation: this.interpretCard(card, 'general')
        };
    }
    getPastPresentFuture() {
        const cards = this.drawCards(3);
        const interpretation = `
Прошлое: ${this.interpretCard(cards[0])}
Настоящее: ${this.interpretCard(cards[1])}
Будущее: ${this.interpretCard(cards[2])}
    `.trim();
        return { cards, interpretation };
    }
}
exports.TarotEngine = TarotEngine;
//# sourceMappingURL=TarotEngine.js.map