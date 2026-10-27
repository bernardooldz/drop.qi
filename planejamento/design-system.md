# Drop.QI - Design System & UI

## Estética Neobrutalista
O design deve ser jovem, com alto contraste, remetendo a uma interface tátil.
- **Bordas:** `border-4 border-black` para cards, botões e modais.
- **Sombras Duras:** `shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]`. Sem blur.
- **Interação Fio-a-Fio:** No `hover` ou `active` de botões, a sombra deve reduzir para `0px` e o elemento deve transladar (translate-x e translate-y) para preencher o espaço da sombra, simulando o clique de um botão físico.
- **Tipografia:** `Space Grotesk` (Impacto/Títulos) e `Inter` (Leitura/Corpo do texto).

## Paleta de Cores e Categorias
Cada categoria sorteada pela IA dita a cor de fundo do card central.
- Ciência & Espaço: Azul Ciano (`#00e5ff`)
- História Bizarra: Amarelo Mostarda (`#ffde59`)
- Natureza & Biologia: Verde Menta (`#00e676`)
- Cultura Pop: Rosa Choque (`#ff66c4`)
- Tech & Invenções: Laranja Vibrante (`#ff9100`)
- Fundo do App (Body): Bege claro (`#F4F0E6`)

## Sistema de Mascotes (Layout Dinâmico)
- A tela principal terá o card da curiosidade centralizado.
- **Mascotes:** Ao redor do card central (em `position: absolute`), haverá áreas reservadas para imagens de personagens. 
- O front-end deverá receber o ID da categoria do banco de dados e renderizar os `<img />` correspondentes àquela categoria (ex: se for ciência, carrega as imagens "astro.png" e "stella.png").
- Adicione classes de animação CSS puras (como `animate-bounce` suave ou keyframes de flutuação) nesses personagens para dar vida (efeito "idle" de jogos).