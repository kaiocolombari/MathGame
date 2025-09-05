export const createHpBar = ( scene: Phaser.Scene, hp: number, maxHp: number, iconKey: string) => {
    // Ícone do personagem
    const icon = scene.add.image(0, 0, iconKey).setOrigin(0).setScale(2);

    // Barra de fundo
    const hpBarBg = scene.add.graphics();
    hpBarBg.fillStyle(0x000000);
    hpBarBg.fillRect(0, 0, 104, 14);

    // Barra de vida
    const hpBar = scene.add.graphics();

    const updateHpBar = (newHp: number) => {
        hp = newHp;
        hpBar.clear();
        hpBar.fillStyle(0xff0000);
        hpBar.fillRect(2, 2, (hp / maxHp) * 100, 10);
    };

    updateHpBar(hp);

    // Container para agrupar tudo
    const container = scene.add.container(0, 0, [
        icon,
        hpBarBg.setPosition(icon.width + 10, 10),
        hpBar.setPosition(icon.width + 10, 10)
    ]);

    container.setScrollFactor(0); // HUD fixo na tela

    return {
        container,
        updateHpBar
    };
};
