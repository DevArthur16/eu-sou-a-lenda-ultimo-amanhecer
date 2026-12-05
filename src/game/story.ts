/**
 * Textos originais escritos para esta adaptação livre de Eu Sou a Lenda.
 * Não são citações de Richard Matheson. As fontes indicam a inspiração no
 * PDF fornecido (148 páginas). A campanha condensa os temas em três dias;
 * suas escolhas e seus desfechos jogáveis não reproduzem o final do livro.
 */

export interface DiaryEntry {
  id: string;
  title: string;
  body: string;
  source: string;
}

export const DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: 'routine',
    title: 'Uma casa contra a noite',
    body: 'Madeira nas janelas. Alho fresco na entrada. Combustível para o gerador. Repito a lista até ela parecer uma vida. A casa ainda é minha, mas tudo do lado de fora precisa ser alcançado antes do anoitecer.',
    source: 'Inspiração: capítulos 1–2, PDF pp. 6–21. Texto original da adaptação.',
  },
  {
    id: 'light',
    title: 'A luz não espera',
    body: 'Eles procuram a sombra quando o sol aparece. Preciso entender por quê. Por enquanto, só tenho uma certeza: uma rua tranquila de manhã pode se transformar em uma armadilha ao fim do dia. Vou conferir o relógio mais uma vez.',
    source: 'Inspiração: capítulos 4–5, PDF pp. 28–39. Texto original da adaptação.',
  },
  {
    id: 'library',
    title: 'O silêncio da biblioteca',
    body: 'Os livros continuam aqui. Fisiologia, sangue, bacteriologia. Não fui treinado para este trabalho, mas posso aprender a fazer uma pergunta de cada vez. Talvez entender o que aconteceu seja uma forma de continuar vivendo.',
    source: 'Inspiração: capítulo 10, PDF pp. 65–70. Texto original da adaptação.',
  },
  {
    id: 'microscope',
    title: 'Antes da resposta, o método',
    body: 'Uma lâmina mal preparada não prova nada. Poeira, luz demais, pressa: todos os meus erros cabem debaixo destas lentes. Hoje organizei a bancada. Amanhã vou repetir a observação antes de acreditar no que desejo encontrar.',
    source: 'Inspiração: capítulo 11, PDF pp. 71–72. Texto original da adaptação.',
  },
  {
    id: 'bacillus',
    title: 'Bacilo vampiris',
    body: 'Há uma bactéria no sangue. A velha lenda tem um organismo por trás dela. Isso explica parte do que vejo, mas descobrir uma causa não significa encontrar uma cura. Ainda preciso aprender a distinguir as perguntas das respostas.',
    source: 'Inspiração: capítulo 11, PDF pp. 72–75. Texto original da adaptação.',
  },
  {
    id: 'garlic',
    title: 'O que o alho faz',
    body: 'O cheiro repele os infectados. Não encontrei uma cura dentro dos bulbos: encontrei uma maneira de mantê-los afastados. Os colares precisam ser renovados. Entre uma hipótese bonita e uma janela protegida, hoje fico com a janela.',
    source: 'Inspiração: capítulos 1, 7 e 16, PDF pp. 8–9, 49–52 e 110–111. Texto original da adaptação.',
  },
  {
    id: 'weapons',
    title: 'Ferir não é compreender',
    body: 'Alguns continuam de pé depois dos disparos. Os mortos reanimados e os infectados vivos não reagem da mesma maneira. Se eu tratar todos como a mesma coisa, posso sobreviver à noite e ainda assim entender tudo errado.',
    source: 'Inspiração: capítulos 11 e 17, PDF pp. 74–75 e 120–125. Texto original da adaptação.',
  },
  {
    id: 'dog',
    title: 'Um pequeno voto de confiança',
    body: 'Deixei comida e esperei. Quando me movo depressa, ele foge; quando fico quieto, aproxima-se um pouco mais. Não vou pedir que me defenda. Depois de tanto silêncio, ouvi-lo beber água já é suficiente.',
    source: 'Inspiração: capítulos 12–13, PDF pp. 79–94. Texto original da adaptação; o cão não recebe nome no romance.',
  },
  {
    id: 'living',
    title: 'Nem todos estão mortos',
    body: 'A infecção não apagou todas as pessoas. Há vivos entre aqueles que aprendi a temer. Meu abrigo protege um corpo; minhas certezas podem estar me impedindo de enxergar quem ainda existe do outro lado.',
    source: 'Inspiração: capítulos 17 e 19, PDF pp. 114–125 e 131–133. Texto original da adaptação.',
  },
  {
    id: 'ruth',
    title: 'Uma voz chamada Ruth',
    body: 'Ela diz que há gente reconstruindo uma vida. Um medicamento permite conviver com a infecção; não é a cura que procurei. Ruth tem medo de mim. Antes de decidir o que fazer, preciso aceitar que o medo não pertence só a quem está nesta casa.',
    source: 'Inspiração: capítulos 15–19, especialmente PDF pp. 131–133. Texto original da adaptação.',
  },
  {
    id: 'legend',
    title: 'Quem conta a história?',
    body: 'Sempre me perguntei o que havia de errado com o mundo. Nunca perguntei o que o mundo via quando eu atravessava suas casas durante o dia. Talvez uma lenda comece quando alguém transforma o medo do outro em silêncio.',
    source: 'Inspiração: capítulo 21, PDF pp. 140–145. Texto original da adaptação.',
  },
];

export interface StoryEnding {
  title: string;
  body: string;
}

export const ENDINGS: Record<'understanding' | 'legend' | 'fall', StoryEnding> = {
  understanding: {
    title: 'Um mundo além do medo',
    body: 'Você escolheu escutar Ruth. A pesquisa revelou uma diferença que as barricadas nunca poderiam mostrar: há pessoas vivas além do abrigo. Nesta releitura, Neville abre espaço para o diálogo, levando consigo as anotações de três dias. Nenhuma cura foi descoberta. O que mudou foi a maneira de olhar para o outro.',
  },
  legend: {
    title: 'A sombra do último homem',
    body: 'Você escolheu resistir. Do outro lado da rua, há quem veja nesta casa o abrigo de um monstro que caminha ao sol. Nesta releitura, a última defesa de Neville deixa uma pergunta: sobreviver basta, quando ninguém reconhece a humanidade do outro? A nova sociedade começa a contar sua própria lenda.',
  },
  fall: {
    title: 'A noite levou o abrigo',
    body: 'Esta tentativa de sobrevivência terminou antes da resposta. Nesta releitura, cada retorno permite outra escolha: uma rota mais curta, uma barricada reparada, alguns minutos dedicados à pesquisa. A cidade ainda guarda caminhos. Recomece e procure o próximo amanhecer.',
  },
};
