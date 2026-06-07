"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const TarotEngine_1 = require("./TarotEngine");
const app = (0, express_1.default)();
const port = process.env.PORT || 3001;
const tarot = new TarotEngine_1.TarotEngine();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});
// Card of the Day Endpoint
app.get('/api/daily', (req, res) => {
    try {
        const reading = tarot.getDailyCard();
        res.json(reading);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Past Present Future Spread Endpoint
app.get('/api/spread', (req, res) => {
    try {
        const reading = tarot.getPastPresentFuture();
        res.json(reading);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
app.listen(port, () => {
    console.log(`Tarot Backend running at http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map