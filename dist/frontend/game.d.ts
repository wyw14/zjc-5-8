interface Question {
    id: number;
    expression: string;
    correctAnswer: number;
    options: number[];
}
declare const canvas: HTMLCanvasElement;
declare const ctx: CanvasRenderingContext2D;
declare const questionText: HTMLElement;
declare const optionBtns: NodeListOf<HTMLButtonElement>;
declare const hpBar: HTMLElement;
declare const hpText: HTMLElement;
declare const scoreText: HTMLElement;
declare const progressText: HTMLElement;
declare const overlay: HTMLElement;
declare const overlayTitle: HTMLElement;
declare const overlayMsg: HTMLElement;
declare const startBtn: HTMLElement;
declare const MAX_HP = 5;
declare let hp: number;
declare let score: number;
declare let currentIndex: number;
declare let questions: Question[];
declare let isLocked: boolean;
interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
    color: string;
    size: number;
}
declare let particles: Particle[];
interface WarriorState {
    x: number;
    y: number;
    swinging: boolean;
    swingTimer: number;
    facingLeft: boolean;
}
declare let warrior: WarriorState;
interface MonsterState {
    x: number;
    y: number;
    targetX: number;
    alive: boolean;
    dying: boolean;
    deathTimer: number;
    hitFlash: number;
}
declare let monster: MonsterState;
declare let damageFlash: number;
declare let animFrame: number;
declare function resize(): void;
declare function initPositions(): void;
declare function spawnParticles(x: number, y: number, count: number, color: string): void;
declare function updateParticles(): void;
declare function drawParticles(): void;
declare function drawWarrior(): void;
declare function drawMonster(): void;
declare function drawGround(): void;
declare function drawDamageFlash(): void;
declare function update(): void;
declare function draw(): void;
declare function gameLoop(): void;
declare function updateHUD(): void;
declare function showQuestion(): void;
declare function fetchQuestions(): Promise<Question[]>;
declare function startGame(): Promise<void>;
declare function endGame(): void;
declare function handleAnswer(idx: number): void;
//# sourceMappingURL=game.d.ts.map