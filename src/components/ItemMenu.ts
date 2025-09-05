export class ItemMenu{
    private container: HTMLElement;
    private listItems: HTMLElement[] = [];
    private selected = 0;
    private onCloseCallback?: () => void;
    private onItemUseCallback?: (itemName: string) => void;
    private itemImages: Record<string, string> = {
        'Poção de Dano': '/assets/potion/danoPotion.png',
        'Poção de Cura': '/assets/potion/curaPotion.png',
        'Poção de Escudo': '/assets/potion/escudoPotion.png',
        'Poção de Dano Extrema': '/assets/potion/danoPotion.png',
        'Poção de Cura Extrema': '/assets/potion/curaPotion.png',
        'Poção de Escudo Extrema': '/assets/potion/escudoPotion.png',
        'Poção de Tempo': '/assets/potion/tempPoiton.png',
        'Poção de Invencibilidade': '/assets/potion/invePotion.png',
        'Poção de Facilidade': '/assets/potion/faciliPotion.png'
    };

    constructor(itens: Record<string, any>) {   
        this.container = document.createElement('div');
        this.container.className = 'item-menu';

        const title = document.createElement('h3');
        title.innerText = 'Itens';
        this.container.appendChild(title);

        const list = document.createElement('ul');
        for (const [itemName, quantity] of Object.entries(itens)) {
            const li = document.createElement('li');

            li.innerText = `${itemName} x${quantity}`;

            const img = document.createElement('img');
            img.src = this.itemImages[itemName];
            img.alt = itemName;
            img.className = 'item-image';
            img.style.display = 'none'; 
            li.appendChild(img);

            li.tabIndex = -1;
            list.appendChild(li);
            this.listItems.push(li);
        }
        this.container.appendChild(list);

        const closeButton = document.createElement('button');
        closeButton.innerText = 'Fechar';
        closeButton.onclick = () => this.close();
        this.container.appendChild(closeButton);

        document.body.appendChild(this.container);

        this.bindKeys();
        this.updateSelection();
    }

    setOnClose(callback: () => void) {
        this.onCloseCallback = callback;
    }

    setOnItemUse(callback: (itemName: string) => void) {
        this.onItemUseCallback = callback;
    }

    private bindKeys() {
        window.addEventListener('keydown', this.handleKeyDown);
    }

    private unbindKeys() {
        window.removeEventListener('keydown', this.handleKeyDown);
    }

    private handleKeyDown = (e: KeyboardEvent) => {
        if (!document.body.contains(this.container)) return;

        if (e.key === 'ArrowUp') {
            this.selected = (this.selected - 1 + this.listItems.length) % this.listItems.length;
            this.updateSelection();
        } else if (e.key === 'ArrowDown') {
            this.selected = (this.selected + 1) % this.listItems.length;
            this.updateSelection();
        } else if (e.key === 'Enter') {
            const selectedItem = this.listItems[this.selected];
            const itemText = selectedItem.innerText;
            const itemName = itemText.split(' x')[0];
            console.log(`Item selecionado: ${itemName}`);
            if (this.onItemUseCallback) {
                this.onItemUseCallback(itemName);
            }
            this.close();
        }
        else if (e.key === 'Escape') {
            this.close();
        }
    };

    private updateSelection() {
        this.listItems.forEach((el, index) => {
            const img = el.querySelector('img') as HTMLImageElement;
            el.classList.toggle('selected', index === this.selected);
            img.style.height = "20px";

            if (index === this.selected) {
                img.style.display = 'inline'; 
            } else {
                img.style.display = 'none'; 
            }
        });
    }

    close() {
        this.unbindKeys();
        this.container.remove();
        if (this.onCloseCallback) this.onCloseCallback();
    }
}
