# Trilha de Idiomas

App de estudos com trilha por nível, plano diário, flashcards com repetição espaçada, exercícios das seis habilidades, organizador de conteúdos, lembretes e gráficos de progresso. Primeiro pacote: **inglês / TOEFL iBT** (formato de 21/01/2026).

## Build a Sentence
Você escreve a frase inteira, sem blocos de palavras (na prova oficial os blocos são dados). A tela mostra em português o que dizer. O app compara com o modelo e marca como certa quando coincide. Se for diferente, **Copiar pedido de correção** leva a pergunta e a sua frase para o Claude, que julga pelo contexto; cole a resposta de volta e o app lê o veredito. O mesmo vale para os textos de escrita.

`packs/en-toefl-extra2.js` traz a terceira leva (NASA, NOAA e USGS).

## Fontes da segunda leva
`packs/en-toefl-extra.js` traz uma unidade por nível. Textos e questões são originais, com base em fatos de páginas da NASA, do USGS e da NOAA (indicadas em cada unidade). Esses órgãos não revisaram nem endossam o conteúdo. O áudio é a voz sintética do navegador.

## Variedade
O plano diário mistura temas em vez de seguir as unidades em ordem, e a Trilha mostra só os níveis e as habilidades: ao escolher uma, o app sorteia um exercício ainda não feito. No reforço, leitura, escuta e gramática usam outra questão do mesmo tipo quando existe; os demais itens repetem. O banco é finito: quando tudo foi feito, o plano volta ao que foi visto há mais tempo.

## Texto novo
O botão **✨ Texto novo** (em Hoje e na Trilha) copia um pedido para o Claude. Cole a resposta de volta e o app cria o exercício (leitura, escuta ou Complete the Words), que entra na Trilha, no plano e no reforço. Texto e gabarito não são conferidos; exclua o que parecer errado.

## Dificuldades
Todo erro (vocabulário, gramática, lacunas, leitura, escuta, frases, pontos da escrita, fala e flashcards marcados como "Errei") volta no dia seguinte como **Reforço**, no topo do plano. Ele só sai da lista após 2 acertos em dias diferentes; um novo erro zera a contagem. Habilidades com 2 ou mais itens em aberto ganham prioridade na trilha. A lista fica em **Progresso**.

## Como abrir
- **Windows:** dê dois cliques em `iniciar.bat` (abre em `http://localhost:8765`). Precisa de Python.
- Sem Python: abra `index.html` no Chrome ou Edge.

Use sempre o mesmo modo de abrir: o progresso fica salvo no navegador, separado por endereço.

## Limites
- O áudio usa a voz sintética do navegador, não são gravações humanas.
- A correção automática de fala compara as palavras reconhecidas; não avalia entonação nem sons isolados. No Chrome e no Edge o áudio pode ser enviado ao serviço de voz do próprio navegador.
- A escrita é avaliada por você (checklist + resposta-modelo), com apoio opcional do Claude por copiar e colar.
- O conteúdo é original e curto (um ciclo de poucas semanas). Complete com o material oficial da ETS.
- As porcentagens são de treino, não preveem a nota oficial.

## Adicionar outro idioma
1. Em **Ajustes → Baixar pacote atual como modelo**, ou copie `packs/es-dele.js`.
2. Edite o JSON e importe em **Ajustes → Importar pacote** (ou crie um `.js` em `packs/` e inclua no `index.html`).

Campos:

| Campo | Conteúdo |
|---|---|
| `id`, `name`, `exam` | identificação (id só com letras, números, `-`, `_`) |
| `speechLang` | código da voz: `fr-FR`, `de-DE`, `it-IT`, `es-ES`… |
| `scale` | `{min, max, step, default}` da nota-meta |
| `skills` | chaves `vocab, grammar, reading, listening, writing, speaking` e seus nomes |
| `levels[]` | `{id, name, band, score, units[]}` |
| `units[]` | `{id, title}` + os blocos opcionais abaixo |
| `placement[]` | `{level, p, o, a}` — 3 por nível |

Blocos de unidade: `vocab` (`[termo, significado, exemplo]`, mínimo 4), `grammar` (`{title, tip, items}`), `completeWords` (`{title, text}` com as letras ocultas entre `{}`), `reading` (`{title, type, text, questions}`), `listening` (`{title, type, items:[{audio, q}]}`), `sentences` (`{context, answer, idea?, also?}`), `writing` (`{type: "email"|"discussion", minutes, prompt, model}`), `repeat` e `interview` (listas de frases).

Uma questão é `{p: pergunta, o: [opções], a: índice da correta, e: explicação}`.

## Testes
`node tests/core.test.js`
