"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const questions_1 = require("./questions");
const app = (0, express_1.default)();
const PORT = 3001;
app.use(express_1.default.static(path_1.default.join(__dirname, '..', 'public')));
app.get('/api/questions', (_req, res) => {
    const questions = (0, questions_1.generateQuestions)(50);
    res.json({ questions });
});
app.get('*', (_req, res) => {
    res.sendFile(path_1.default.join(__dirname, '..', 'public', 'index.html'));
});
app.listen(PORT, () => {
    console.log(`Game server running at http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map