export class OptionScene extends Phaser.Scene {
    private selected = 0;
    private options: HTMLElement[] = [];
    private arrow: any;
    constructor() {
        super('OptionScene');
    }

    preload() {
        this.load.image('menu-back', '/assets/utils/mainMenuback.png');
        this.load.audio('select-audio', '/assets/sounds/menu-select-sound.mp3');
    }

    create() {
        this.add.image(0, 0, 'menu-back').setOrigin(0).setScale(2);
        this.input.setDefaultCursor('none');

        this.input.keyboard.on('keydown-UP', this.moveUp, this);
        this.input.keyboard.on('keydown-DOWN', this.moveDown, this);
        this.input.keyboard.on('keydown-ENTER', this.selectOption, this);

        const checkReady = setInterval(() => {
            this.options = Array.from(document.querySelectorAll('.html-options .menu-option'));
            this.arrow = document.querySelector('.html-options .arrow-options2');

            if (this.options.length > 0 && this.options[0].getBoundingClientRect().height > 0) {
                clearInterval(checkReady);
                this.updateSelection();
            }
        }, 50);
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
            el.classList.toggle('menu-option selected', index === this.selected);
        });
        const value = this.options[this.selected].dataset.value;
        const selectedOption = this.options[this.selected];
        const rect = selectedOption.getBoundingClientRect();
        const scrollY = window.scrollY || document.documentElement.scrollTop;
        console.log(this.options);
        try {
            switch (value) {
                case 'sons':
                    this.arrow.style.top = `${rect.top + scrollY - 73}px`;
                    this.arrow.style.left = `${rect.left - 420}px`
                    break;
                case 'records':
                    this.arrow.style.top = `${rect.top + scrollY - 73}px`;
                    this.arrow.style.left = `${rect.left - 420}px`
                    break;
                case 'back':
                    this.arrow.style.top = `${rect.top + scrollY - 73}px`;
                    this.arrow.style.left = `${rect.left - 400}px`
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

        if (value === 'sons') {
            console.log("Toggling sound...");
        } else if (value === 'records') {
            // Mostrar records, se houver
            console.log("Mostrar records...");
        } else if (value === 'back') {
            // Voltar ao menu principal
            const htmlMenu = document.querySelector('.html-menu');
            const htmlOptions = document.querySelector('.html-options');
            if (htmlOptions) htmlOptions.classList.add('hidden');
            if (htmlMenu) htmlMenu.classList.remove('hidden');
            this.scene.start('mainMenuScene');
        }
    }

    update() { return 0; }
}