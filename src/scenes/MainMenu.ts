export class mainMenuScene extends Phaser.Scene {
    private selected = 0;
    private options: HTMLElement[] = [];
    private arrow: any;

    constructor() {
        super('mainMenuScene');
    }

    preload() {
        this.load.audio('select-audio', '/assets/sounds/menu-select-sound.mp3');
        this.load.image('menu-back', '/assets/utils/mainMenuback.png');
        this.load.audio('action-audio', '/assets/sounds/click-buttons-ui-menu-sounds-effects-button-6-203600.mp3')
    }

    create() {
        this.input.setDefaultCursor('none');
        this.options = Array.from(document.querySelectorAll('.menu-option'));
        this.arrow = document.querySelector('.html-menu .arrow');

        this.add.image(0, 0, 'menu-back').setOrigin(0).setScale(2);

        this.input.keyboard.on('keydown-UP', this.moveUp, this);
        this.input.keyboard.on('keydown-DOWN', this.moveDown, this);
        this.input.keyboard.on('keydown-ENTER', this.selectOption, this);
        this.updateSelection();
    }

    moveUp() {
        this.selected = (this.selected - 1 + this.options.length) % this.options.length;
        this.updateSelection();
    }

    moveDown() {
        this.selected = (this.selected + 1) % this.options.length;
        this.updateSelection();
    }

    updateSelection() {
        this.options.forEach((el, index) => {
            el.classList.toggle('selected', index === this.selected);
        });
        const value = this.options[this.selected].dataset.value;
        const selectedOption = this.options[this.selected];
        const rect = selectedOption.getBoundingClientRect();
        const scrollY = window.scrollY || document.documentElement.scrollTop;
        try {
            switch (value) {
                case '1':
                    this.arrow.style.top = `${rect.top + scrollY - 251}px`;
                    this.arrow.style.left = `${rect.left - 740}px`
                    break;
                case '2':
                    this.arrow.style.top = `${rect.top + scrollY - 251}px`;
                    this.arrow.style.left = `${rect.left - 740}px`
                    break;
                case 'options':
                    this.arrow.style.top = `${rect.top + scrollY - 251}px`;
                    this.arrow.style.left = `${rect.left - 720}px`
                    break;
                case 'exit':
                    this.arrow.style.top = `${rect.top + scrollY - 251}px`;
                    this.arrow.style.left = `${rect.left - 720}px`
                    break;
            }
        } catch (e) {
            console.log(e);
        }
        this.sound.play('select-audio');
    }

    selectOption() {
        this.sound.play('action-audio');
        const value = this.options[this.selected].dataset.value;

        if (value === '1') {
            // this.scene.start('GameScene', { players: 1 });
        } else if (value === '2') {
            const htmlMenu = document.querySelector('.html-menu');
            if (htmlMenu) htmlMenu.classList.add('hidden');
            this.scene.start('GameScene');
        } else if (value === 'options') {
            const htmlMenu = document.querySelector('.html-menu');
            const htmlOptions = document.querySelector('.html-options');
            if (htmlMenu) htmlMenu.classList.add('hidden');
            if (htmlOptions) htmlOptions.classList.remove('hidden');
            setTimeout(() => {
                this.scene.start('OptionScene');
            }, 50);
        } else if (value === 'exit') {
            this.game.destroy(true);
        }
    }
}
