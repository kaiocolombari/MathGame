# Jogo Educativo de Matemática em Phaser 3 + TypeScript

![header](https://i.imgur.com/6lcIxDs.png)

Este é um jogo feito com [Phaser 3](https://github.com/photonstorm/phaser) e [TypeScript](https://www.typescriptlang.org/), usando [Rollup](https://rollupjs.org) e ⚡️ desenvolvimento rápido com [Vite](https://vitejs.dev/).

O objetivo do jogo é **aprender e praticar perguntas simples de matemática** (como adição, subtração e porcentagem) através de um **sistema de combate por turnos**. O jogador responde perguntas para atacar, defender ou usar itens em um duelo divertido.

---

## Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `yarn install` | Instala as dependências do projeto |
| `yarn dev` | Inicia o servidor de desenvolvimento, assistindo mudanças em tempo real |
| `yarn build` | Compila o código para produção |
| `yarn serve` | Roda um servidor para testar os arquivos compilados |

---

## Como Jogar

1. Clone o repositório:
```bash
git clone https://github.com/kaiocolombari/MathGame.git
```

2. Entre na pasta do projeto:
```bash
cd MathGame
```
3. Instale as dependências:

```bash
yarn install
```
4. Inicie o servidor de desenvolvimento:

```bash
yarn dev
```
5. Abra o navegador em http://localhost:3000.

---

## No jogo:
- Cada turno permite atacar respondendo perguntas de matemática.
- É possível defender e tentar bloquear ataques do adversário.
- Itens especiais podem ser usados para aumentar dano, curar ou melhorar defesa.
- O objetivo é derrotar o oponente respondendo corretamente e rapidamente.

---

## Produção
Após rodar yarn build, os arquivos para produção estarão na pasta dist.
Para testar a versão de produção:

```bash
yarn serve
```

Acesse http://localhost:5000.

---

## Tecnologias Utilizadas
- Phaser 3 – engine de jogos em 2D
- TypeScript – tipagem e desenvolvimento mais seguro
- Rollup – bundler rápido
- Vite – desenvolvimento com HMR rápido
- HTML/CSS – interface e menus

---

## Contribuição
Contribuições são bem-vindas!
1. Faça um fork do projeto
2. Crie uma branch com sua feature (git checkout -b feature/nome-da-feature)
3. Faça commit das alterações (git commit -m 'Adiciona nova feature')
4. Envie para o repositório remoto (git push origin feature/nome-da-feature)
5. Abra um Pull Request

---

## Licença
Este projeto está sob a licença MIT.
