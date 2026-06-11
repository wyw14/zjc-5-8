"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateQuestions = generateQuestions;
function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = randInt(0, i);
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
function generateQuestion(id) {
    const op = Math.random() < 0.5 ? '+' : '-';
    let a, b, answer;
    if (op === '+') {
        a = randInt(1, 50);
        b = randInt(1, 50);
        answer = a + b;
    }
    else {
        a = randInt(10, 99);
        b = randInt(1, a);
        answer = a - b;
    }
    const expression = `${a} ${op} ${b}`;
    const optionSet = new Set([answer]);
    while (optionSet.size < 3) {
        const offset = randInt(1, 5) * (Math.random() < 0.5 ? 1 : -1);
        const fake = answer + offset;
        if (fake >= 0 && fake !== answer) {
            optionSet.add(fake);
        }
    }
    return { id, expression, correctAnswer: answer, options: shuffle([...optionSet]) };
}
function generateQuestions(count = 50) {
    const questions = [];
    for (let i = 0; i < count; i++) {
        questions.push(generateQuestion(i + 1));
    }
    return questions;
}
//# sourceMappingURL=questions.js.map