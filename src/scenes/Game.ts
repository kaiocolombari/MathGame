import { defineConfig } from 'vite';
import Phaser from 'phaser';
import { createAnimation, createCharacter1, createCharacter2, loadSprites, createCharacter1Red, createCharacter2Red } from '../player/player';
import { ActionMenu } from '../components/ActionMenu';
import Character from '../player/playerStats';
import { Player1Attack, loadSpriteattack, animsSpriteattack, Player2Attack } from '../anims/attackPlayerAnim';
import { ItemMenu } from '../components/ItemMenu';


export default class Demo extends Phaser.Scene {
    private player!: Phaser.GameObjects.Sprite;
    private playerEnemy!: Phaser.GameObjects.Sprite;
    private turn: number = 1;
    private currentAction: string = '';
    private actionMenu!: ActionMenu;
    private itemMenu?: ItemMenu;
    private healthBarConfig = {
        x1: 0,
        x2: 0,
        y: 20,
        width: 350,
        height: 25
    };

    private playerHealth: number = 100;
    private enemyHealth: number = 100;

    private playerHealthBar!: Phaser.GameObjects.Graphics;
    private enemyHealthBar!: Phaser.GameObjects.Graphics;
    private playerHealthText!: Phaser.GameObjects.Text;
    private enemyHealthText!: Phaser.GameObjects.Text;

    private questionBox!: HTMLElement;
    private questionText!: HTMLElement;
    private questionInput!: HTMLInputElement;
    private submitAnswerButton!: HTMLButtonElement;
    private timerText!: HTMLElement;
    private timerInterval!: number;
    private timeRemaining: number = 30;
    private currentQuestion!: { question: string, answer: number };
    private readonly POSITION_PLAYER = { x: 435, y: 720 };
    private readonly POSITION_ENEMY = { x: 695, y: 410 };

    private easyPercentageQuestions = [
        { question: 'Quanto é 50% de 100?', answer: 50 },
        { question: 'Quanto é 25% de 80?', answer: 20 },
        { question: 'Quanto é 10% de 200?', answer: 20 },
        { question: 'Quanto é 75% de 40?', answer: 30 },
        { question: 'Quanto é 20% de 150?', answer: 30 },
        { question: 'Quanto é 5% de 60?', answer: 3 },
        { question: 'Quanto é 30% de 90?', answer: 27 },
        { question: 'Quanto é 50% de 70?', answer: 35 },
        { question: 'Quanto é 200% de 50?', answer: 100 },
        { question: 'Quanto é 400% de 25?', answer: 100 },
    ];

    private itensType = [
        { name: 'Poção de Dano', value: 50, duration: 1 },
        { name: 'Poção de Cura', value: 15, duration: 1 },
        { name: 'Poção de Escudo', value: 50, duration: 1 },
        { name: 'Poção de Dano Extrema', value: 1, duration: 1 },
        { name: 'Poção de Cura Extrema', value: 1, duration: 1 },
        { name: 'Poção de Escudo Extrema', value: 50, duration: 1 },
        { name: 'Poção de Tempo', value: 20, duration: 3 },
        { name: 'Poção de Invencibilidade', value: 1, duration: 1 },
        { name: 'Poção de Facilidade', value: 0.01, duration: Infinity },
    ];

    private estatiPlayer1: Record<string, any> = {
        win: null,
        acertos: null,
        defesas: null,
        maxAcertos: null,
        maxDefesas: null,
        itensUsados: null,
        pontuacao: null
    };

    private historyDamage: Record<any, number> = {};
    private historyDefend: Record<any, number> = {};

    private itensPlayer1: Record<string, any> = {};
    private itensPlayer2: Record<string, any> = {};

    // Efeitos ativos temporários por jogador (resetam a cada turno)
    private activeEffects: Record<number, { bonusDano?: boolean, bonusDefesa?: boolean, bonusDanoExtrema?: boolean, bonusCuraExtrema?: boolean, bonusEscudoExtrema?: boolean }> = { 1: {}, 2: {} };



    constructor() {
        super('GameScene');
    }

    preload() {
        this.load.image("spaceBack", '/assets/imagemGrande.png');
        this.load.image("spaceBackMini", '/assets/imagemPequena.png');
        this.load.tilemapTiledJSON("mapaSpace", '/assets/mapaSpace.json');
        this.load.audio("GameSound", '/assets/sounds/music.mp3');
        this.load.audio("PotionSound", '/assets/sounds/potionSound.mp3');
        this.load.audio("ErrorSound", '/assets/sounds/erroSound.mp3');
        loadSprites(this);
        loadSpriteattack(this);
    }
    private createHealthBars(): void {
        this.playerHealthBar = this.add.graphics();
        this.enemyHealthBar = this.add.graphics();

        const barWidth = 350;
        const barHeight = 25;
        const spacing = 50;
        const screenWidth = this.scale.width;
        const startX = (screenWidth - (barWidth * 2 + spacing)) / 2;
        this.healthBarConfig.x1 = startX;
        this.healthBarConfig.x2 = startX + barWidth + spacing;


        this.playerHealthText = this.add.text(startX + 10, 22, 'Jogador 1', {
            fontSize: '14px', color: '#ffffff', fontFamily: 'Arial',
        }).setDepth(1);

        this.enemyHealthText = this.add.text(startX + barWidth + spacing + 10, 22, 'Jogador 2', {
            fontSize: '14px', color: '#ffffff', fontFamily: 'Arial',
        }).setDepth(1);

        this.drawHealthBar(this.playerHealthBar, startX, 20, barWidth, barHeight, this.playerHealth, true);
        this.drawHealthBar(this.enemyHealthBar, startX + barWidth + spacing, 20, barWidth, barHeight, this.enemyHealth, false);
    }

    private drawHealthBar(bar: Phaser.GameObjects.Graphics, x: number, y: number, width: number, height: number, health: number, isLeft: boolean): void {
        bar.clear();
        const percent = Phaser.Math.Clamp(health / 100, 0, 1);

        bar.fillStyle(0x000000);
        bar.fillRoundedRect(x - 3, y - 3, width + 6, height + 6, isLeft ? { tl: 10, bl: 10, tr: 0, br: 0 } : { tr: 10, br: 10, tl: 0, bl: 0 });

        bar.fillStyle(0x222222);
        bar.fillRoundedRect(x, y, width, height, isLeft ? { tl: 8, bl: 8, tr: 0, br: 0 } : { tr: 8, br: 8, tl: 0, bl: 0 });

        bar.fillStyle(0xff4444);
        bar.fillRoundedRect(x, y, width * percent, height, isLeft ? { tl: 8, bl: 8, tr: 0, br: 0 } : { tr: 8, br: 8, tl: 0, bl: 0 });
    }

    create() {
        this.sound.play("GameSound", { volume: 0.2, loop: true });
        const map = this.make.tilemap({ key: 'mapaSpace' });
        const tilesetB = map.addTilesetImage('space', 'spaceBack');
        const tilesetM = map.addTilesetImage('spaceDown', 'spaceBackMini');

        map.createLayer('background', tilesetB, 0, 0);
        map.createLayer('background2', tilesetM, 0, 0);

        createAnimation(this);
        animsSpriteattack(this);

        const turnPlayer = document.querySelector('.action-option-title');
        if (turnPlayer) turnPlayer.textContent = `Jogador ${this.turn}`;

        const personagem1 = new Character('Tux', 100, 'player1_idle_back', 'player1_idle_back');
        const personagem2 = new Character('Tux', 100, 'player2_idle_front', 'player2_idle_front');
        const personagem1Red = new Character('Tux', 100, 'player_1_idle_back_red', 'player_1_idle_back_red');
        const personagem2Red = new Character('Tux', 100, 'player_2_idle_front_red', 'player_2_idle_front_red');

        this.player = createCharacter1(this, personagem1);
        this.playerEnemy = createCharacter2(this, personagem2Red);

        this.player.setPosition(this.POSITION_PLAYER.x, this.POSITION_PLAYER.y);
        this.playerEnemy.setPosition(this.POSITION_ENEMY.x, this.POSITION_ENEMY.y);

        this.createHealthBars();
        this.setupQuestionUI();

        this.itensPlayer1 = {
            "Poção de Dano": 1,
            "Poção de Cura": 2,
            "Poção de Escudo": 1,
            "Poção de Tempo": 1,
            "Poção de Invencibilidade": 1,
            "Poção de Facilidade": 1
        }

        this.actionMenu = new ActionMenu();
        this.actionMenu.setOnAction((action) => {
            if (!this.questionBox.classList.contains('hidden') || this.itemMenu) {
                return; 
            }

            if (action === 'attack' || action === 'defend') {
                this.currentAction = action;
                this.showQuestion(action);
            } else if (action === 'items') {
                this.actionMenu.disableNavigation();

                const itens = this.turn === 1 ? this.itensPlayer1 : this.itensPlayer2;
                this.itemMenu = new ItemMenu(itens);

                this.itemMenu.setOnItemUse((itemName: string) => {
                    const inventory = this.turn === 1 ? this.itensPlayer1 : this.itensPlayer2;
                    const player = this.turn;

                    let canUse = true;

                    const effects = this.activeEffects[player];

                    if (itemName === 'Poção de Cura' || itemName === 'Poção de Cura Extrema') {
                        const healAmount = itemName === 'Poção de Cura' ? 25 : 50;
                        const currentHealth = this.turn === 1 ? this.playerHealth : this.enemyHealth;

                        if (currentHealth >= 100) {
                            canUse = false;
                            this.alertPotion(player, itemName + ' (vida cheia)');
                            this.sound.play("ErrorSound");
                        } else {
                            this.sound.play("PotionSound");
                            const newHealth = Math.min(currentHealth + healAmount, 100);
                            if (this.turn === 1) {
                                this.playerHealth = newHealth;
                                this.drawHealthBar(
                                    this.playerHealthBar,
                                    this.healthBarConfig.x1,
                                    this.healthBarConfig.y,
                                    this.healthBarConfig.width,
                                    this.healthBarConfig.height,
                                    this.playerHealth, true
                                );
                            } else {
                                this.enemyHealth = newHealth;
                                this.drawHealthBar(
                                    this.enemyHealthBar,
                                    this.healthBarConfig.x2,
                                    this.healthBarConfig.y,
                                    this.healthBarConfig.width,
                                    this.healthBarConfig.height,
                                    this.enemyHealth, false
                                );
                            }
                        }
                    } else {
                        switch (itemName) {
                            case 'Poção de Dano':
                                if (effects.bonusDano) {
                                    canUse = false;
                                    this.alertPotion(player, itemName);
                                    this.sound.play("ErrorSound");
                                } else {
                                    effects.bonusDano = true;
                                    this.sound.play("PotionSound");
                                }
                                break;
                            case 'Poção de Dano Extrema':
                                if (effects.bonusDanoExtrema) {
                                    canUse = false;
                                    this.alertPotion(player, itemName);
                                    this.sound.play("ErrorSound");
                                } else {
                                    effects.bonusDanoExtrema = true;
                                    this.sound.play("PotionSound");
                                }
                                break;
                            case 'Poção de Escudo':
                                if (effects.bonusDefesa) {
                                    canUse = false;
                                    this.alertPotion(player, itemName);
                                    this.sound.play("ErrorSound");
                                } else {
                                    effects.bonusDefesa = true;
                                    this.sound.play("PotionSound");
                                }
                                break;
                            case 'Poção de Escudo Extrema':
                                if (effects.bonusEscudoExtrema) {
                                    canUse = false;
                                    this.alertPotion(player, itemName);
                                    this.sound.play("ErrorSound");
                                } else {
                                    effects.bonusEscudoExtrema = true;
                                    this.sound.play("PotionSound");
                                }
                                break;
                        }
                    }

                    if (canUse) {
                        if (inventory[itemName] && inventory[itemName] > 0) {
                            inventory[itemName]--;
                            if (inventory[itemName] === 0) {
                                delete inventory[itemName];
                            }
                        }
                        this.showPotion(player, itemName);
                        this.itemMenu?.close();
                    }
                });

                this.itemMenu.setOnClose(() => {
                    this.itemMenu = undefined;
                    this.actionMenu.enableNavigation();
                });
            }
        });
        this.actionMenu.show();
    }

    private giveRandomItemToPlayer(player: number) {
        const item = this.getRandomItemByChance();
        const inventory = player === 1 ? this.itensPlayer1 : this.itensPlayer2;
        inventory[item.name] = (inventory[item.name] || 0) + 1;
        this.showItemGained(player, item.name);
    }

    private consumeItemFromInventory(player: number, itemName: string): boolean {
        const inventory = player === 1 ? this.itensPlayer1 : this.itensPlayer2;

        if (inventory[itemName] && inventory[itemName] > 0) {
            inventory[itemName]--;
            return true;
        }

        return false;
    }


    private showItemGained(player: number, itemName: string) {
        console.log(`Jogador ${player} ganhou: ${itemName}`);
        console.log(this.historyDamage[player]);
        console.log(this.historyDefend[player]);
        const baseY = 80;
        const offsetY = 40;
        const yPosition = baseY + ((player - 1) * offsetY);

        const message = this.add.text(this.scale.width / 2, yPosition,
            `Jogador ${player} ganhou: ${itemName}`,
            {
                fontSize: '20px',
                color: 'gold',
                fontFamily: 'Arial',
                padding: { x: 15, y: 8 },
            }
        ).setOrigin(0.5).setDepth(100).setAlpha(0);

        this.tweens.add({
            targets: message,
            alpha: 1,
            duration: 300,
            yoyo: true,
            hold: 2200,
            onComplete: () => message.destroy()
        });
    }

    private showPotion(player: number, itemName: string) {
        const baseY = 80;
        const offsetY = 40;
        const yPosition = baseY + ((player - 1) * offsetY);

        const message = this.add.text(this.scale.width / 2, yPosition,
            `Jogador ${player} usou: ${itemName}`,
            {
                fontSize: '20px',
                color: 'gold',
                fontFamily: 'Arial',
                padding: { x: 15, y: 8 },
            }
        ).setOrigin(0.5).setDepth(100).setAlpha(0);

        this.tweens.add({
            targets: message,
            alpha: 1,
            duration: 300,
            yoyo: true,
            hold: 2200,
            onComplete: () => message.destroy()
        });
    }
    private alertPotion(player: number, itemName: string) {
        const baseY = 80;
        const offsetY = 40;
        const yPosition = baseY + ((player - 1) * offsetY);

        const message = this.add.text(this.scale.width / 2, yPosition,
            `Não é possivel usar mais de uma: ${itemName}`,
            {
                fontSize: '20px',
                color: 'red',
                fontFamily: 'Arial',
                padding: { x: 15, y: 8 },
            }
        ).setOrigin(0.5).setDepth(100).setAlpha(0);

        this.tweens.add({
            targets: message,
            alpha: 1,
            duration: 300,
            yoyo: true,
            hold: 2200,
            onComplete: () => message.destroy()
        });
    }


    private getRandomItemByChance() {
        const total = this.itensType.reduce((acc, item) => acc + item.value, 0);
        const rand = Phaser.Math.FloatBetween(0, total);
        let acc = 0;

        for (const item of this.itensType) {
            acc += item.value;
            if (rand <= acc) {
                return item;
            }
        }
        return this.itensType[this.itensType.length - 1];
    }


    private checkAnswer() {
        clearInterval(this.timerInterval);
        const userAnswer = parseInt(this.questionInput.value);
        const currentAction = this.currentAction;
        this.questionBox.classList.add('hidden');

        const acerto = userAnswer === this.currentQuestion.answer;
        const tempo = this.timeRemaining;

        const isPlayer1 = this.turn === 1;
        const turnoAtual = this.turn;
        const turnoOponente = isPlayer1 ? 2 : 1;

        if (currentAction === 'defend') {
            const bonusDefesa =
                this.activeEffects[turnoAtual]?.bonusEscudoExtrema ? 15 : this.activeEffects[turnoAtual]?.bonusDefesa ? 5 : 0;

            const defend = tempo + bonusDefesa;
            this.historyDamage[turnoAtual] = defend;

            this.historyDefend[turnoAtual] = acerto ? defend : -1;

            if (this.historyDefend[1] !== undefined && this.historyDefend[2] !== undefined) {
                this.giveRandomItemToPlayer(1);
                this.giveRandomItemToPlayer(2);

                delete this.historyDefend[1];
                delete this.historyDefend[2];
            }

            this.time.delayedCall(500, () => this.switchTurn());
            return;
        }

        const tempoDefesa = this.historyDefend[turnoOponente] ?? null;

        if (!acerto || tempo <= 0) {
            if (tempoDefesa && tempoDefesa > 0) {
                this.giveRandomItemToPlayer(turnoOponente);
            }
        } else {
            if (tempoDefesa && tempoDefesa > 0 && tempoDefesa >= tempo) {
                this.giveRandomItemToPlayer(turnoOponente);
            } else {
                const bonusDano = this.activeEffects[turnoAtual]?.bonusDanoExtrema ? 15 : this.activeEffects[turnoAtual]?.bonusDano ? 5 : 0;
                const damage = tempo + bonusDano;
                this.historyDamage[turnoAtual] = damage;

                if (isPlayer1) {
                    this.damageEnemy(damage);
                    Player1Attack(this, this.player);
                } else {
                    this.damagePlayer(damage);
                    Player2Attack(this, this.playerEnemy);
                }
            }
        }

        delete this.historyDefend[turnoAtual];

        this.time.delayedCall(500, () => this.switchTurn());
        this.activeEffects[turnoAtual].bonusDano = false;
        this.activeEffects[turnoAtual].bonusDefesa = false;
    }



    private showQuestion(actionType: string) {
        this.currentQuestion = this.getRandomQuestion();
        this.questionText.innerText = this.currentQuestion.question;
        this.questionInput.value = '';
        this.timeRemaining = 30;
        this.updateTimer();

        this.questionBox.classList.remove('hidden');
        clearInterval(this.timerInterval);
        this.timerInterval = window.setInterval(() => {
            this.timeRemaining--;
            this.updateTimer();
            if (this.timeRemaining <= 0) {
                clearInterval(this.timerInterval);
                this.questionBox.classList.add('hidden');
                this.switchTurn();
            }
        }, 1000);
    }

    private updateTimer() {
        this.timerText.innerText = `Tempo restante: ${this.timeRemaining}s`;
    }

    private setupQuestionUI() {
        this.questionBox = document.getElementById('question-container')!;
        this.questionText = document.getElementById('question-text')!;
        this.questionInput = document.getElementById('answer-input') as HTMLInputElement;
        this.submitAnswerButton = document.getElementById('submit-answer') as HTMLButtonElement;
        this.timerText = document.getElementById('timer')!;

        this.submitAnswerButton.onclick = () => this.checkAnswer();
    }

    private damageEnemy(amount: number): void {
        this.enemyHealth = Math.max(this.enemyHealth - amount, 0);
        const barWidth = 350;
        const spacing = 30;
        const screenWidth = this.scale.width;
        const startX = (screenWidth - (barWidth * 2 + spacing)) / 2;
        this.drawHealthBar(this.enemyHealthBar, startX + barWidth + spacing, 20, barWidth, 25, this.enemyHealth, false);
    }

    private damagePlayer(amount: number): void {
        this.playerHealth = Math.max(this.playerHealth - amount, 0);
        const barWidth = 350;
        const spacing = 30;
        const screenWidth = this.scale.width;
        const startX = (screenWidth - (barWidth * 2 + spacing)) / 2;
        this.drawHealthBar(this.playerHealthBar, startX, 20, barWidth, 25, this.playerHealth, true);
    }

    private getRandomQuestion() {
        const index = Phaser.Math.Between(0, this.easyPercentageQuestions.length - 1);
        return this.easyPercentageQuestions[index];
    }


    private switchTurn() {
        this.turn = this.turn === 1 ? 2 : 1;

        const turnPlayer = document.querySelector('.action-option-title');
        if (turnPlayer) turnPlayer.textContent = `Jogador ${this.turn}`;

        const isTurn1 = this.turn === 1;

        this.player.setTexture(isTurn1 ? 'player1_idle_back' : 'player2_idle_front');
        this.playerEnemy.setTexture(isTurn1 ? 'player_2_idle_front_red' : 'player_1_idle_back_red');

        if (isTurn1) {
            this.player.setPosition(this.POSITION_PLAYER.x, this.POSITION_PLAYER.y);
            this.playerEnemy.setPosition(this.POSITION_ENEMY.x, this.POSITION_ENEMY.y);
        } else {
            this.player.setPosition(this.POSITION_ENEMY.x, this.POSITION_ENEMY.y);
            this.playerEnemy.setPosition(this.POSITION_PLAYER.x, this.POSITION_PLAYER.y);
        }

        this.player.play(this.player.texture.key, true);
        this.playerEnemy.play(this.playerEnemy.texture.key, true);

        this.actionMenu.show();
    }

}