# Proveniência dos assets

Todos os assets visuais deste projeto foram desenhados originalmente em código para esta entrega. Não há imagens extraídas do livro, de filmes, de buscadores ou de pacotes de terceiros. Não foi utilizado nenhum asset visual externo do itch.io; a alternativa escolhida dentro do requisito é **arte desenhada**.

| Arquivo | Conteúdo | Técnica / origem |
| --- | --- | --- |
| `src/art/painter.ts` | Terreno, telhados, fachadas, árvores, veículos, personagens, cão, suprimentos, iluminação e vinheta | Formas e texturas autorais com Canvas 2D; geração determinística a partir de sementes. |
| `public/art/hero-scene.svg` | Rua suburbana, casa protegida, Neville, figuras noturnas, cidade distante e lua | Ilustração vetorial original em SVG, com camadas de geometria, gradientes e textura. |
| `public/art/favicon.svg` | Casa com janela acesa | Ícone vetorial original em SVG. |

## Direção de arte

Paleta de azuis de petróleo, verdes acinzentados e âmbar. A casa acesa serve como referência visual de abrigo. O protagonista usa casaco de ocre envelhecido; os habitantes noturnos têm roupas e pele dessaturadas. A figura do vampiro é humanoide e evita reproduzir a aparência de adaptações cinematográficas.

Os carros e casas têm formas inspiradas genericamente em subúrbios norte-americanos de meados do século XX; não representam modelos comerciais específicos. A arte de capa é uma composição interpretativa do jogo, não uma ilustração documental de uma passagem precisa do romance.

## Contratos técnicos

- `drawGround`: apenas terreno e textura, para ser renderizado uma vez em cache. A planta das ruas é responsabilidade do mapa do jogo.
- `drawBuilding`: `x/y` representam canto superior esquerdo; `w/h` são as dimensões do corpo da construção. A ilustração pode ultrapassar esses limites com sombra, beiral, varanda e luz. `roofAlpha` permite transição visual de cobertura.
- Árvores, carros, personagens, itens e postes: `x/y` são o ponto de referência central.
- `angle`: radianos, com a frente voltada inicialmente para o eixo X positivo.
- `time`: segundos. A animação é uma interpretação visual do estado de movimento.
- As texturas procedurais usam sementes estáveis; não são arquivos ou imagens importados.

A ambientação e os personagens são uma adaptação estudantil de **Eu Sou a Lenda**, de Richard Matheson. Esta declaração de origem descreve a autoria dos arquivos visuais e não concede direitos sobre a obra literária subjacente.
