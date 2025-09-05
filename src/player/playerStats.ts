export default class Character {
    nome: string;
    maxHp: number;
    hp: number;
    spriteKey: string;
    animationKey: string;

    constructor(nome: string, maxHp: number, spriteKey: string, animationKey: string) {
        this.nome = nome;
        this.maxHp = maxHp;
        this.hp = maxHp;
        this.spriteKey = spriteKey;
        this.animationKey = animationKey;
    }

    levarDano(valor: number) {
        this.hp = Math.max(0, this.hp - valor);
    }

    estaVivo(): boolean {
        return this.hp > 0;
    }
}
