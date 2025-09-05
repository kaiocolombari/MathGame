export class ActionMenu {
    private container: HTMLElement;
    private options: NodeListOf<HTMLElement>;
    private selectedIndex: number = 0;
    private onActionCallback: ((action: string) => void) | null = null;
    private navigationEnabled: boolean = true;

    constructor() {
        this.container = document.querySelector('.action-menu')!;
        this.options = this.container.querySelectorAll('.action-option');
        this.updateSelection();

        // Evento de teclado
        window.addEventListener('keydown', this.keyDownHandler);
    }

    private keyDownHandler = (e: KeyboardEvent) => {
        if (!this.navigationEnabled) return; // bloqueia navegação se desabilitada
        if (this.container.classList.contains('hidden')) return; // se menu escondido, ignora

        switch (e.key) {
            case 'ArrowUp':
                e.preventDefault();
                this.moveSelection(-1);
                break;
            case 'ArrowDown':
                e.preventDefault();
                this.moveSelection(1);
                break;
            case 'Enter':
                e.preventDefault();
                this.selectOption();
                break;
        }
    }

    private moveSelection(delta: number) {
        const length = this.options.length;
        this.selectedIndex = (this.selectedIndex + delta + length) % length;
        this.updateSelection();
    }

    private updateSelection() {
        this.options.forEach((option, index) => {
            if (index === this.selectedIndex) {
                option.classList.add('selected');
                option.setAttribute('aria-selected', 'true');
            } else {
                option.classList.remove('selected');
                option.setAttribute('aria-selected', 'false');
            }
        });
    }

    private selectOption() {
        const option = this.options[this.selectedIndex];
        const action = option.getAttribute('data-action');
        if (action && this.onActionCallback) {
            this.onActionCallback(action);
        }
    }

    setOnAction(callback: (action: string) => void) {
        this.onActionCallback = callback;
    }

    show() {
        this.container.classList.remove('hidden');
        this.navigationEnabled = true;
    }

    hide() {
        this.container.classList.add('hidden');
        this.navigationEnabled = false;
    }

    disableNavigation() {
        this.navigationEnabled = false;
    }

    enableNavigation() {
        if (!this.container.classList.contains('hidden')) {
            this.navigationEnabled = true;
        }
    }
}
