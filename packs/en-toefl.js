/* Pacote de idioma: Inglês → TOEFL iBT (formato de 21/01/2026).
   Todo o conteúdo é original, criado para treino. Não são questões oficiais da ETS.
   Formato documentado em README.md — copie este arquivo para criar outro idioma. */
(function () {
  // Atalhos: q(pergunta, opções, índice da correta, explicação)
  const q = (p, o, a, e) => ({ p, o, a, e });

  window.PACKS = window.PACKS || {};
  window.PACKS['en-toefl'] = {
    id: 'en-toefl',
    name: 'Inglês · TOEFL iBT',
    exam: 'TOEFL iBT',
    speechLang: 'en-US',
    scale: { min: 1, max: 6, step: 0.5, default: 4.5 },
    // Escala antiga 0–120: [mínimo da faixa, nota 1–6] (tabela de comparação da ETS)
    legacy: { max: 120, bands: [[0, 1], [12, 1.5], [24, 2], [34, 2.5], [44, 3], [58, 3.5], [72, 4], [86, 4.5], [95, 5], [107, 5.5], [114, 6]] },
    skills: {
      vocab: 'Vocabulário', grammar: 'Gramática', reading: 'Leitura',
      listening: 'Compreensão auditiva', writing: 'Escrita', speaking: 'Fala e pronúncia'
    },
    levels: [
      /* ───────────── A2 ───────────── */
      {
        id: 'A2', name: 'Fundamentos', band: '2 – 2.5', score: 2.5,
        units: [
          {
            id: 'a2-1', title: 'Vida no campus',
            vocab: [
              ['schedule', 'horário, cronograma', 'My class schedule changes every term.'],
              ['assignment', 'tarefa, trabalho', 'The assignment is due on Friday.'],
              ['library', 'biblioteca', 'The library closes at nine.'],
              ['borrow', 'pegar emprestado', 'Can I borrow your notes?'],
              ['lend', 'emprestar', 'She can lend you a pen.'],
              ['dormitory', 'alojamento estudantil', 'He lives in a dormitory.'],
              ['tuition', 'mensalidade', 'Tuition is paid twice a year.'],
              ['attend', 'frequentar, comparecer', 'Students must attend the lab.'],
              ['deadline', 'prazo final', 'I missed the deadline.'],
              ['available', 'disponível', 'The room is available after lunch.']
            ],
            grammar: {
              title: 'Presente simples x presente contínuo',
              tip: 'Presente simples: rotina e fatos (She studies every day). Presente contínuo: ação em andamento ou temporária (She is studying now). Verbos de estado (know, like, need) quase nunca vão no contínuo.',
              items: [
                q('The library usually ___ at 8 a.m.', ['open', 'opens', 'is opening', 'opening'], 1, '"usually" indica rotina → presente simples, 3ª pessoa com -s.'),
                q('Be quiet, please. Students ___ an exam.', ['take', 'takes', 'are taking', 'taking'], 2, 'Ação acontecendo agora → presente contínuo.'),
                q('I ___ your answer now.', ['am understanding', 'understand', 'understands', 'understanding'], 1, 'understand é verbo de estado.'),
                q('___ your roommate work on weekends?', ['Do', 'Is', 'Does', 'Are'], 2, 'Pergunta no presente simples, 3ª pessoa → Does.')
              ]
            },
            completeWords: {
              title: 'A new library hour',
              text: 'Starting next week, the library will stay open until midnight. Many stu{dents} asked f{or} more ti{me} to stu{dy} in a qui{et} place. The new sche{dule} will be tes{ted} for one mo{nth}. If ma{ny} people u{se} it, the change wi{ll} continue.'
            },
            reading: [
              {
                title: 'Notice: Computer Lab', type: 'Read in Daily Life',
                text: 'COMPUTER LAB – ROOM 204\nThe lab will be closed this Thursday from 1 p.m. to 4 p.m. for software updates. Students who need to print may use the printers on the first floor of the library. Regular hours return on Friday.',
                questions: [
                  q('Why will the lab be closed?', ['A holiday', 'Software updates', 'Broken printers', 'An exam'], 1, '"closed ... for software updates".'),
                  q('Where can students print on Thursday afternoon?', ['Room 204', 'The dormitory', 'The library', 'They cannot print'], 2, '"printers on the first floor of the library".')
                ]
              }
            ],
            listening: [
              {
                title: 'Choose a response', type: 'Listen and Choose a Response',
                items: [
                  { audio: 'Do you know when the assignment is due?', q: q('Choose the best response.', ['Yes, it is very long.', 'On Friday, I think.', 'In the library.', 'No, I did not do it.'], 1, 'A pergunta é sobre QUANDO.') },
                  { audio: 'Would you mind if I borrowed your notes?', q: q('Choose the best response.', ['Not at all. Here you go.', 'Yes, I minded.', 'I borrowed it yesterday.', 'The notes are interesting.'], 0, '"Would you mind...?" → "Not at all" aceita o pedido.') },
                  { audio: 'Why were you late to class this morning?', q: q('Choose the best response.', ['At nine o\'clock.', 'The bus broke down.', 'It is a history class.', 'I will be on time.'], 1, '"Why" pede um motivo.') }
                ]
              }
            ],
            sentences: [
              { context: 'Where did you study last night?', answer: 'I studied in the library with my friend.', idea: 'Você estudou na biblioteca com um amigo.', also: ['I studied at the library with my friend.', 'I studied in the library with a friend.'] },
              { context: 'Is the professor in her office?', answer: 'No, she will be back after lunch.', idea: 'Não, ela vai voltar depois do almoço.' },
              { context: 'Can you help me with this?', answer: 'Of course, I can help you after class.', idea: 'Claro, você pode ajudar depois da aula.', also: ['Sure, I can help you after class.', 'Of course I can help you after class.'] }
            ],
            writing: {
              type: 'email', minutes: 7,
              prompt: 'You will miss a class next Tuesday. Write an email to your professor, Dr. Lee. In your email: (1) say which class you will miss, (2) explain why, (3) ask how you can get the materials.',
              model: 'Dear Dr. Lee,\n\nI am writing to let you know that I will miss your Biology class next Tuesday. I have a medical appointment that I could not move to another day.\n\nCould you please tell me how I can get the materials from that class? I can also ask a classmate for notes, but I would like to know if there are any slides or new assignments.\n\nThank you for your understanding.\n\nBest regards,\nAna'
            },
            repeat: [
              'The library is open.',
              'Please bring your student card.',
              'Class starts at nine in the morning.',
              'You can print your paper on the first floor.',
              'The professor will answer questions after the lecture.',
              'Students must return all books before the end of the term.',
              'If you need help with your schedule, visit the office next to the cafeteria.'
            ],
            interview: [
              'What subject do you enjoy studying the most?',
              'Where do you usually study, and why?',
              'Do you prefer studying alone or with other people? Explain.',
              'Some people say students should not work while studying. What do you think?'
            ]
          },
          {
            id: 'a2-2', title: 'Rotina, serviços e passado',
            vocab: [
              ['appointment', 'consulta, horário marcado', 'I have an appointment at three.'],
              ['receipt', 'recibo', 'Keep the receipt.'],
              ['refund', 'reembolso', 'You can ask for a refund.'],
              ['improve', 'melhorar', 'I want to improve my English.'],
              ['decide', 'decidir', 'We decided to take the bus.'],
              ['arrive', 'chegar', 'They arrived early.'],
              ['neighborhood', 'bairro', 'The neighborhood is safe.'],
              ['crowded', 'lotado', 'The cafeteria is crowded at noon.'],
              ['several', 'vários', 'I read several articles.'],
              ['instead', 'em vez disso', 'We walked instead.']
            ],
            grammar: {
              title: 'Passado simples e comparativos',
              tip: 'Passado simples: ação terminada em momento definido (I visited her yesterday). Comparativo: adjetivo curto + -er than; longo: more ... than. Irregulares: good → better, bad → worse.',
              items: [
                q('We ___ the museum last Sunday.', ['visit', 'visited', 'have visit', 'visiting'], 1, '"last Sunday" → passado simples.'),
                q('This route is ___ than the other one.', ['more short', 'shorter', 'shortest', 'the shorter'], 1, 'Adjetivo curto: -er than.'),
                q('She ___ the bus this morning.', ['didn\'t caught', 'didn\'t catch', 'not catched', 'doesn\'t caught'], 1, 'Depois de didn\'t vem o verbo na base.'),
                q('My second essay was ___ than the first.', ['gooder', 'more good', 'better', 'best'], 2, 'good → better.')
              ]
            },
            completeWords: {
              title: 'The farmers market',
              text: 'Last year, our town opened a small market. Every Saturday, local far{mers} sell fresh fo{od} there. At fir{st}, only a f{ew} people ca{me}. Now the mar{ket} is very popu{lar}. Visitors li{ke} it beca{use} the pri{ces} are fair a{nd} the vegetables are good.'
            },
            reading: [
              {
                title: 'Email: Bike repair', type: 'Read in Daily Life',
                text: 'Hi Marco,\nThe campus bike shop can fix your brakes on Wednesday. The repair costs $15 for students, but you need to show your ID. Please drop off the bike before 10 a.m. It should be ready the same afternoon.\n— Jenna',
                questions: [
                  q('What needs to be repaired?', ['A wheel', 'The brakes', 'The seat', 'A light'], 1, '"fix your brakes".'),
                  q('What must Marco bring to get the student price?', ['A receipt', 'His ID', '$10', 'A form'], 1, '"you need to show your ID".')
                ]
              }
            ],
            listening: [
              {
                title: 'Conversation: At the pharmacy', type: 'Listen to a Conversation',
                items: [
                  {
                    audio: 'A: Excuse me, I bought this medicine yesterday, but it is the wrong one. B: I am sorry about that. Do you have the receipt? A: Yes, here it is. Can I get a refund? B: We cannot give money back for medicine, but we can exchange it for the right one.',
                    q: q('What will the pharmacy do?', ['Give a refund', 'Exchange the product', 'Call a doctor', 'Nothing'], 1, '"we can exchange it".')
                  }
                ]
              }
            ],
            sentences: [
              { context: 'How was your weekend?', answer: 'It was great because I visited my parents.', idea: 'Foi ótimo porque você visitou seus pais.' },
              { context: 'Did you like the new cafeteria?', answer: 'Yes, but it was more crowded than the old one.', idea: 'Sim, mas estava mais cheia do que a antiga.', also: ['Yes, but it was more crowded than the old cafeteria.'] },
              { context: 'Why did you take the train?', answer: 'I took the train because it is faster.', idea: 'Você pegou o trem porque é mais rápido.' }
            ],
            writing: {
              type: 'email', minutes: 7,
              prompt: 'You bought a book online, but the wrong book arrived. Write an email to the store. In your email: (1) say what you ordered, (2) describe the problem, (3) say what you want the store to do.',
              model: 'Dear Sir or Madam,\n\nLast week I ordered a chemistry textbook from your online store. The package arrived yesterday, but it contained a history book instead.\n\nI need the chemistry book for a class that starts soon. Could you please send the correct book as soon as possible and tell me how to return the wrong one?\n\nThank you for your help.\n\nSincerely,\nAna Souza'
            },
            repeat: [
              'The shop opens at ten.',
              'You can pay with a card.',
              'Please keep your receipt for thirty days.',
              'The bus stop is across from the main gate.',
              'We offer a small discount to all students.',
              'The clinic is closed on weekends, but you can call for advice.',
              'Remember to make an appointment before you visit the advisor next week.'
            ],
            interview: [
              'What did you do last weekend?',
              'How do you usually travel to school or work?',
              'What would you improve in your neighborhood?',
              'Do you think online shopping is better than going to stores? Why?'
            ]
          }
        ]
      },
      /* ───────────── B1 ───────────── */
      {
        id: 'B1', name: 'Intermediário', band: '3 – 3.5', score: 3.5,
        units: [
          {
            id: 'b1-1', title: 'Ciência do dia a dia',
            vocab: [
              ['research', 'pesquisa', 'The research took two years.'],
              ['evidence', 'evidência', 'There is strong evidence for this.'],
              ['increase', 'aumentar', 'Temperatures increase in summer.'],
              ['decline', 'diminuir, declínio', 'Bee populations have declined.'],
              ['affect', 'afetar', 'Sleep affects memory.'],
              ['effect', 'efeito', 'The effect was small.'],
              ['species', 'espécie(s)', 'Many species live here.'],
              ['habitat', 'habitat', 'The habitat was destroyed.'],
              ['require', 'exigir', 'Plants require light.'],
              ['likely', 'provável', 'Rain is likely tonight.']
            ],
            grammar: {
              title: 'Present perfect x passado simples',
              tip: 'Present perfect (have/has + particípio): passado ligado ao presente, sem data definida (Scientists have found...). Passado simples: momento definido (in 2010, last year). "since" = ponto de partida; "for" = duração.',
              items: [
                q('Researchers ___ this lake since 2015.', ['study', 'studied', 'have studied', 'are study'], 2, '"since 2015" → present perfect.'),
                q('The team ___ the first sample in March.', ['has collected', 'collected', 'collects', 'have collected'], 1, 'Data definida → passado simples.'),
                q('The city has had this program ___ five years.', ['since', 'for', 'during', 'from'], 1, 'Duração → for.'),
                q('Pollution ___ many river species.', ['has affected', 'has effected', 'is affect', 'affecting'], 0, 'affect é o verbo; effect normalmente é o substantivo.')
              ]
            },
            completeWords: {
              title: 'Why leaves change color',
              text: 'In many forests, leaves turn yellow or red in autumn. During summer, a green pig{ment} called chlorophyll hel{ps} the plant ma{ke} food. As the da{ys} become sho{rter}, the tree prod{uces} less of th{is} substance. The gr{een} color then disap{pears}, and other col{ors} become visi{ble}.'
            },
            reading: [
              {
                title: 'Urban bees', type: 'Read an Academic Passage',
                text: 'For years, people assumed that bees could thrive only in the countryside. Recent studies, however, suggest that some cities offer surprisingly good habitats. Gardens, parks and balconies provide a wide variety of flowers that bloom at different times of the year. In contrast, large farms often grow a single crop, so food is plentiful for only a few weeks. Cities may also use fewer agricultural pesticides. Still, urban beekeeping has limits. If too many hives are placed in one area, honeybees can compete with wild bees for the same flowers. Researchers therefore recommend planting more flowers rather than simply adding more hives.',
                questions: [
                  q('What is the passage mainly about?', ['How to make honey', 'Whether cities can support bees', 'The history of farming', 'Why bees sting'], 1, 'Ideia principal: cidades como habitat, com limites.'),
                  q('Why can large farms be a problem for bees?', ['They are too cold', 'Food is available for a short period', 'They have too many hives', 'They have no crops'], 1, '"food is plentiful for only a few weeks".'),
                  q('The word "thrive" is closest in meaning to', ['disappear', 'do well', 'travel', 'compete'], 1, 'thrive = prosperar.'),
                  q('What do researchers recommend?', ['Adding more hives', 'Banning honeybees', 'Planting more flowers', 'Moving bees to farms'], 2, 'Última frase.')
                ]
              }
            ],
            listening: [
              {
                title: 'Announcement: Lab safety', type: 'Listen to an Announcement',
                items: [
                  {
                    audio: 'Attention, chemistry students. Because the ventilation system is being repaired, all experiments in Building C have been moved to Building A this week. Your lab time stays the same. Please remember to bring your safety glasses, since there are no extra pairs in Building A.',
                    q: q('What should students do?', ['Come at a new time', 'Bring safety glasses', 'Repair the system', 'Cancel the experiment'], 1, '"remember to bring your safety glasses".')
                  },
                  {
                    audio: 'Just one more thing. The report that was due Monday can now be handed in on Wednesday. I know the move has made planning harder for some of you.',
                    q: q('What has changed about the report?', ['It is shorter', 'It is cancelled', 'The deadline is later', 'It must be done in groups'], 2, 'De segunda para quarta.')
                  }
                ]
              }
            ],
            sentences: [
              { context: 'Have you finished the lab report?', answer: 'Not yet, but I have already collected all the data.', idea: 'Ainda não, mas você já coletou todos os dados.' },
              { context: 'What did the professor say about the exam?', answer: 'She said that it would cover the first five chapters.', idea: 'Ela disse que a prova abrangeria os cinco primeiros capítulos.', also: ['She said it would cover the first five chapters.'] },
              { context: 'Why are you reading about bees?', answer: 'I need to write a paper on how cities affect them.', idea: 'Você precisa escrever um trabalho sobre como as cidades as afetam.', also: ['I need to write a paper about how cities affect them.'] }
            ],
            writing: {
              type: 'discussion', minutes: 10,
              prompt: 'Professor: This week we are discussing city life. Should cities spend money on more parks, or are there more urgent needs? Share your opinion.\n\nPaul: Parks are nice, but housing is much more urgent. People need a place to live first.\n\nMei: I disagree. Parks improve health, and that saves money in the long term.\n\nWrite a post of at least 100 words that answers the professor and adds something new.',
              model: 'I side with Mei, although Paul is right that housing matters. In my view, parks are not a luxury, especially in crowded neighborhoods where apartments are small. A nearby green space gives children somewhere safe to play and gives adults a free way to exercise. For example, when my city turned an empty lot into a small park, many of my neighbors started walking there every evening. Another point that nobody mentioned is temperature: trees make streets cooler during heat waves, which protects older people. Therefore, instead of choosing between homes and parks, the city should plan new housing that includes green areas from the beginning.'
            },
            repeat: [
              'The results are very clear.',
              'Scientists have studied this lake for years.',
              'The experiment will be moved to another building.',
              'Please wear safety glasses at all times in the laboratory.',
              'Many species depend on flowers that bloom in early spring.',
              'According to the study, city gardens can provide food for wild bees.',
              'Although the evidence is promising, researchers say that more work is needed before we can be certain.'
            ],
            interview: [
              'How much time do you spend in nature, and what do you do there?',
              'Tell me about an environmental problem in your area.',
              'What can one person do to help with that problem?',
              'Some people think governments, not individuals, should solve environmental problems. Do you agree?'
            ]
          },
          {
            id: 'b1-2', title: 'Tecnologia e aprendizagem',
            vocab: [
              ['device', 'aparelho', 'Turn off your device.'],
              ['access', 'acesso, acessar', 'Students have access to the database.'],
              ['provide', 'fornecer', 'The course provides feedback.'],
              ['benefit', 'benefício', 'One benefit is flexibility.'],
              ['drawback', 'desvantagem', 'The main drawback is cost.'],
              ['rely on', 'depender de', 'We rely on the internet.'],
              ['distract', 'distrair', 'Phones distract students.'],
              ['efficient', 'eficiente', 'This method is more efficient.'],
              ['although', 'embora', 'Although it rained, we went.'],
              ['whereas', 'ao passo que', 'He likes math, whereas I like art.']
            ],
            grammar: {
              title: 'Condicionais e modais',
              tip: 'Real: If + presente, will. Hipotética: If + passado, would. Terceira: If + had + particípio, would have. Modais (can, should, must) são seguidos do verbo na base.',
              items: [
                q('If the server fails, students ___ their work.', ['would lose', 'will lose', 'lost', 'had lost'], 1, 'Condicional real.'),
                q('If I ___ more time, I would take that course.', ['have', 'had', 'will have', 'would have'], 1, 'Hipótese presente → passado.'),
                q('If she had saved the file, she ___ it.', ['won\'t lose', 'wouldn\'t have lost', 'didn\'t lose', 'wouldn\'t lose it'], 1, 'Terceira condicional.'),
                q('You should ___ a copy of your essay.', ['to keep', 'keeping', 'keep', 'kept'], 2, 'Modal + base.')
              ]
            },
            completeWords: {
              title: 'Taking notes by hand',
              text: 'Some researchers believe that writing notes by hand helps students learn. Because hand{writing} is slower than typ{ing}, students can{not} copy every wo{rd}. Instead, th{ey} must choose the ma{in} ideas and expl{ain} them in th{eir} own lang{uage}. This pro{cess} may impr{ove} memory.'
            },
            reading: [
              {
                title: 'The spacing effect', type: 'Read an Academic Passage',
                text: 'Students often study a topic intensively the night before a test. This strategy, known as cramming, can produce acceptable results the next morning, but much of the information is soon lost. A more durable approach is to spread study sessions over several days or weeks, a pattern called spaced practice. Each time learners return to material they have partly forgotten, they must work to retrieve it, and this effort appears to strengthen memory. The benefit is not always obvious at first: during study, cramming can feel more productive because the material seems familiar. That feeling of familiarity, however, is a poor guide to what students will remember a month later.',
                questions: [
                  q('What is spaced practice?', ['Studying in a large room', 'Spreading study over time', 'Studying just before a test', 'Reading very slowly'], 1, 'Definição na 3ª frase.'),
                  q('Why does spaced practice strengthen memory?', ['It takes less time', 'Learners must make an effort to recall', 'It avoids all forgetting', 'It feels easier'], 1, '"they must work to retrieve it".'),
                  q('The word "durable" is closest in meaning to', ['long-lasting', 'expensive', 'popular', 'quick'], 0, 'durable = duradouro.'),
                  q('What can be inferred about feeling familiar with material?', ['It guarantees good grades', 'It can mislead students', 'It only happens with spaced practice', 'It lasts a month'], 1, '"a poor guide".')
                ]
              }
            ],
            listening: [
              {
                title: 'Talk: Online courses', type: 'Listen to an Academic Talk',
                items: [
                  {
                    audio: 'Today I want to question a common idea: that online courses fail because the technology is bad. In most of the courses we looked at, the video and the website worked well. What predicted whether students finished was something simpler: whether they had a fixed time each week to work on the course. Students who decided when they would study were far more likely to complete it.',
                    q: q('What is the speaker\'s main point?', ['Online technology is unreliable', 'Having a regular study time matters', 'Videos should be shorter', 'Online courses are cheaper'], 1, 'O que previa a conclusão era um horário fixo.')
                  },
                  {
                    audio: 'So if you are taking one of these courses, I would not start by buying a better laptop. I would start by opening your calendar.',
                    q: q('What does the speaker imply?', ['Planning helps more than new equipment', 'Laptops are not allowed', 'Calendars are part of the grade', 'Students should drop the course'], 0, 'Abrir o calendário = planejar.')
                  }
                ]
              }
            ],
            sentences: [
              { context: 'Do you use your phone in class?', answer: 'I try not to, because it distracts me from the lecture.', idea: 'Você tenta não usar, porque ele te distrai da aula.' },
              { context: 'What would you do if your computer broke?', answer: 'I would borrow one from the library until it was fixed.', idea: 'Você pegaria um emprestado da biblioteca até o seu ser consertado.', also: ['I would borrow one from the library until mine was fixed.'] },
              { context: 'Was the online course helpful?', answer: 'Yes, although I wish it had provided more feedback.', idea: 'Sim, embora você quisesse que tivesse dado mais retorno.' }
            ],
            writing: {
              type: 'email', minutes: 7,
              prompt: 'Your online course platform is not accepting your assignment, and the deadline is tonight. Write an email to your instructor, Professor Grant. In your email: (1) describe the problem, (2) say what you have already tried, (3) ask for a specific solution.',
              model: 'Dear Professor Grant,\n\nI am writing about a problem with the course platform. When I try to upload my sociology assignment, which is due tonight, I receive an error message and the file does not appear.\n\nI have already tried a different browser, restarted my computer and saved the document as a PDF, but nothing has worked. I have attached the file and a screenshot of the error to this message.\n\nWould it be possible to accept this email as my submission, or to extend the deadline until the platform is working again?\n\nThank you very much for your help.\n\nBest regards,\nLucas Ferreira'
            },
            repeat: [
              'Turn off your phone, please.',
              'The website is not working today.',
              'You can access the article from any device.',
              'Students who plan their week usually finish the course.',
              'One drawback of online classes is the lack of contact with others.',
              'If you save your work often, you will not lose it when the system fails.',
              'Although technology can make learning more efficient, it can also distract us from what really matters.'
            ],
            interview: [
              'How do you use technology when you study?',
              'Have you taken an online course? Describe your experience.',
              'What is one drawback of relying on the internet?',
              'Should schools ban phones in classrooms? Why or why not?'
            ]
          }
        ]
      },
      /* ───────────── B2 ───────────── */
      {
        id: 'B2', name: 'Intermediário avançado', band: '4 – 4.5', score: 4.5,
        units: [
          {
            id: 'b2-1', title: 'História, economia e sociedade',
            vocab: [
              ['significant', 'significativo', 'There was a significant change.'],
              ['emerge', 'surgir', 'New markets emerged.'],
              ['sustain', 'sustentar, manter', 'The land could not sustain them.'],
              ['scarce', 'escasso', 'Water was scarce.'],
              ['surplus', 'excedente', 'Farmers sold the surplus.'],
              ['consequently', 'consequentemente', 'Consequently, prices rose.'],
              ['nevertheless', 'no entanto', 'Nevertheless, trade continued.'],
              ['derive', 'derivar, obter', 'The word derives from Latin.'],
              ['widespread', 'generalizado', 'The practice became widespread.'],
              ['undermine', 'minar, enfraquecer', 'The scandal undermined trust.'],
              ['account for', 'explicar; representar', 'Exports account for half the income.'],
              ['prior to', 'antes de', 'Prior to 1900, few could read.']
            ],
            grammar: {
              title: 'Voz passiva e orações relativas',
              tip: 'Passiva: be + particípio, muito comum em texto acadêmico. Relativas: who (pessoas), which (coisas, pode vir após vírgula), that (restritiva), whose (posse), where (lugar).',
              items: [
                q('The canal ___ in less than ten years.', ['built', 'was built', 'has building', 'was build'], 1, 'Passiva: was + particípio.'),
                q('Coins, ___ were once made of silver, are now mostly alloys.', ['that', 'which', 'who', 'whose'], 1, 'Após vírgula: which.'),
                q('The merchants ___ ships were lost could not pay.', ['who', 'which', 'whose', 'that'], 2, 'Posse → whose.'),
                q('Little ___ about the town before 1300.', ['knows', 'is known', 'is knowing', 'has knew'], 1, 'Passiva no presente.')
              ]
            },
            completeWords: {
              title: 'The printing press',
              text: 'The printing press transformed European society. Before its inven{tion}, books were cop{ied} by hand and were there{fore} expen{sive}. Printing made it poss{ible} to produce ma{ny} identical copies quick{ly}. As pri{ces} fell, liter{acy} gradually spr{ead}, and new ideas trav{eled} farther than ever bef{ore}.'
            },
            reading: [
              {
                title: 'Salt and early trade', type: 'Read an Academic Passage',
                text: 'Few ordinary substances have shaped economic history as much as salt. Prior to refrigeration, salting was among the most reliable ways to preserve meat and fish, which allowed food to be stored through winter and carried over long distances. Because natural deposits were unevenly distributed, communities that controlled them held a considerable advantage. Governments soon recognized that a necessity with few substitutes made an ideal target for taxation: people would continue to buy it even when its price rose. Such taxes generated dependable revenue, but they also bred resentment, particularly among the poor, who spent a larger share of their income on it. The importance of salt declined only when new methods of preservation and large-scale mining made it cheap and, eventually, unremarkable.',
                questions: [
                  q('According to the passage, why was salt an ideal object of taxation?', ['It was a luxury', 'People had few alternatives to it', 'It was easy to hide', 'Only the rich bought it'], 1, '"a necessity with few substitutes".'),
                  q('The word "bred" is closest in meaning to', ['reduced', 'produced', 'hid', 'punished'], 1, 'bred resentment = gerou ressentimento.'),
                  q('Why does the author mention the poor?', ['To show the tax hit them harder', 'To explain mining methods', 'To argue salt was unhealthy', 'To describe trade routes'], 0, 'Gastavam uma parcela maior da renda.'),
                  q('What led to the decline in salt\'s importance?', ['Higher taxes', 'New preservation methods and cheaper production', 'A shortage of deposits', 'Changes in taste'], 1, 'Última frase.')
                ]
              }
            ],
            listening: [
              {
                title: 'Talk: Opportunity cost', type: 'Listen to an Academic Talk',
                items: [
                  {
                    audio: 'Let us say the university has an empty lot and decides to build a parking garage on it. Students often tell me the cost of the garage is the money spent on concrete and labor. An economist would say you have left something out. That same land could have held a dormitory, or a clinic. The value of the best alternative you gave up is called the opportunity cost, and it is real even though no one writes a check for it.',
                    q: q('Why does the professor mention a parking garage?', ['To criticize the university', 'To illustrate opportunity cost', 'To explain construction prices', 'To propose a clinic'], 1, 'É um exemplo do conceito.')
                  },
                  {
                    audio: 'Notice that I said the best alternative, not all of them added together. You could only ever have built one thing on that lot.',
                    q: q('What does the professor clarify?', ['Costs of all alternatives are added', 'Only the best forgone alternative counts', 'The lot could hold two buildings', 'Opportunity cost is a fee'], 1, '"the best alternative, not all of them".')
                  }
                ]
              }
            ],
            sentences: [
              { context: 'Did you enjoy the history lecture?', answer: 'Yes, I had no idea that salt was once taxed so heavily.', idea: 'Sim, você não fazia ideia de que o sal já foi tão taxado.', also: ['Yes, I had no idea salt was once taxed so heavily.'] },
              { context: 'Why was the seminar cancelled?', answer: 'The speaker whose flight was delayed could not arrive in time.', idea: 'O palestrante, cujo voo atrasou, não conseguiu chegar a tempo.' },
              { context: 'Have you chosen a topic?', answer: 'I am still wondering which period would be easiest to research.', idea: 'Você ainda está pensando em qual período seria mais fácil de pesquisar.' }
            ],
            writing: {
              type: 'discussion', minutes: 10,
              prompt: 'Professor: Some governments tax products such as sugary drinks to change people\'s behavior. Do you think this is a good policy? Explain your view.\n\nDaniel: Yes. Higher prices make people buy less, and the money can fund health care.\n\nPriya: I am not convinced. These taxes hurt low-income families the most.\n\nWrite a post of at least 100 words that states your position and contributes a new idea.',
              model: 'I support such taxes, but only under one condition that neither Daniel nor Priya mentioned: the revenue should visibly return to the people who pay the most. Priya is right that a flat tax takes a larger share from poorer households. However, that effect can be offset if the money makes fruit and vegetables cheaper or pays for free meals at public schools. Moreover, a tax can influence producers as well as consumers. When the rate depends on sugar content, companies have a reason to change their recipes, so people consume less sugar even if their habits stay the same. Without these design choices, I would agree that the policy risks becoming merely another way to raise money.'
            },
            repeat: [
              'Salt was extremely valuable.',
              'Prices rose because supplies were scarce.',
              'The tax provided a dependable source of revenue.',
              'Merchants who controlled the trade routes became very wealthy.',
              'Prior to refrigeration, food was preserved by drying or salting it.',
              'The opportunity cost is the value of the best alternative that you give up.',
              'Although the policy was widely criticized, the government kept it because it accounted for a large part of its income.'
            ],
            interview: [
              'Tell me about a decision you made that involved giving something up.',
              'How do you usually decide what to spend money on?',
              'Do you think schools should teach personal finance? Why?',
              'Some argue that taxes are an effective way to change behavior. What is your opinion?'
            ]
          }
        ]
      },
      /* ───────────── C1 ───────────── */
      {
        id: 'C1', name: 'Avançado', band: '5 – 5.5', score: 5.5,
        units: [
          {
            id: 'c1-1', title: 'Argumentação acadêmica',
            vocab: [
              ['albeit', 'ainda que', 'It worked, albeit slowly.'],
              ['notwithstanding', 'não obstante', 'Notwithstanding the cost, they proceeded.'],
              ['conjecture', 'conjectura', 'This remains pure conjecture.'],
              ['corroborate', 'corroborar', 'Other data corroborate the finding.'],
              ['refute', 'refutar', 'The study refutes that claim.'],
              ['ubiquitous', 'onipresente', 'Plastic is ubiquitous.'],
              ['nuanced', 'cheio de nuances', 'She offered a nuanced view.'],
              ['inherent', 'inerente', 'Risk is inherent in research.'],
              ['mitigate', 'mitigar', 'Trees mitigate heat.'],
              ['presuppose', 'pressupor', 'The argument presupposes equality.'],
              ['confound', 'confundir (variável)', 'Income may confound the result.'],
              ['compelling', 'convincente', 'The evidence is compelling.']
            ],
            grammar: {
              title: 'Inversão, subjuntivo e hedging',
              tip: 'Inversão após advérbio negativo: Rarely have we seen... Subjuntivo após recommend/insist/essential that: verbo na base. Hedging: may, might, appear to, suggest — evita afirmar demais.',
              items: [
                q('Not only ___ the method slow, but it is also costly.', ['the method is', 'is', 'it is', 'does'], 1, 'Inversão após "Not only".'),
                q('The committee recommended that the study ___ repeated.', ['is', 'was', 'be', 'would'], 2, 'Subjuntivo: base.'),
                q('___ the data been available, the conclusion might have differed.', ['If', 'Had', 'Have', 'Should'], 1, 'Condicional invertida: Had + sujeito + particípio.'),
                q('Which sentence is most appropriately hedged?', ['Coffee causes better memory.', 'Coffee may be associated with better memory.', 'Coffee obviously improves memory.', 'Everyone knows coffee helps memory.'], 1, 'Linguagem cautelosa.')
              ]
            },
            completeWords: {
              title: 'Correlation and causation',
              text: 'A correlation between two variables does not demonstrate that one causes the other. A third fac{tor} may infl{uence} both, produ{cing} a mislea{ding} association. Resear{chers} therefore att{empt} to cont{rol} for such varia{bles}, ideally by assi{gning} participants to condi{tions} at ran{dom}.'
            },
            reading: [
              {
                title: 'Memory as reconstruction', type: 'Read an Academic Passage',
                text: 'It is tempting to imagine memory as a recording that can be replayed intact. Considerable evidence points instead to a reconstructive process: at the moment of recall, fragments of an experience are assembled with general knowledge and expectations to form a coherent account. This arrangement has evident advantages, since it permits us to make sense of incomplete information and to apply past experience to novel situations. Yet the same flexibility renders memory vulnerable. The wording of a question, for instance, may alter what a witness subsequently reports, without the witness being aware of any change. Notably, the confidence with which a memory is held is an imperfect indicator of its accuracy, particularly after the event has been repeatedly discussed. None of this implies that memory is generally worthless; rather, it suggests that its reliability depends heavily on the conditions under which it is retrieved.',
                questions: [
                  q('What is the author\'s main purpose?', ['To argue memory is useless', 'To explain that recall is reconstructive, with benefits and risks', 'To describe how to improve memory', 'To criticize courts'], 1, 'Equilibra vantagens e vulnerabilidades.'),
                  q('The word "renders" is closest in meaning to', ['makes', 'returns', 'draws', 'prevents'], 0, 'render + adjetivo = tornar.'),
                  q('What can be inferred about a very confident witness?', ['They are always right', 'They may still be mistaken', 'They have not discussed the event', 'They are lying'], 1, 'Confiança é indicador imperfeito.'),
                  q('Why does the author use the sentence beginning "None of this implies"?', ['To retract the argument', 'To prevent an overgeneralization', 'To introduce a new study', 'To give an example'], 1, 'Evita concluir que a memória não vale nada.')
                ]
              }
            ],
            listening: [
              {
                title: 'Conversation: Office hours', type: 'Listen to a Conversation',
                items: [
                  {
                    audio: 'A: I read your draft. The argument is interesting, but you treat the survey as if it settled the question. B: The sample was pretty large, though. A: Large, yes. But who answered it? You mention it was posted on a fitness website. B: Oh. So people who already exercise were more likely to reply. A: Exactly. Size does not fix that.',
                    q: q('What problem does the professor identify?', ['The sample was too small', 'The sample was not representative', 'The draft was too long', 'The survey was copied'], 1, 'Viés de seleção.')
                  },
                  {
                    audio: 'B: Should I throw the survey out? A: Not necessarily. Just be honest about what it can show, and look for a second source with a different population.',
                    q: q('What does the professor advise?', ['Delete the survey', 'State its limits and add another source', 'Repeat it on the same website', 'Change the topic'], 1, 'Reconhecer limites e buscar outra fonte.')
                  }
                ]
              }
            ],
            sentences: [
              { context: 'What did you think of the article?', answer: 'Compelling as it was, I doubt the results would hold elsewhere.', idea: 'Por mais convincente que fosse, você duvida que os resultados valham em outro lugar.', also: ['Although it was compelling, I doubt the results would hold elsewhere.'] },
              { context: 'Why did the reviewers reject the paper?', answer: 'They insisted that the authors rule out any confounding factors.', idea: 'Eles insistiram que os autores descartassem quaisquer fatores de confusão.' },
              { context: 'Should we cite this study?', answer: 'Not until we know whether its findings have been corroborated.', idea: 'Só depois de sabermos se os resultados foram corroborados.' }
            ],
            writing: {
              type: 'discussion', minutes: 10,
              prompt: 'Professor: Should universities require all students to take courses outside their major? Give a reasoned position.\n\nElena: Yes. Specialists who know only one field struggle to see the bigger picture.\n\nTom: Requirements raise tuition costs and delay graduation. Curious students will explore on their own.\n\nWrite a post of at least 120 words that engages with at least one classmate and adds a new consideration.',
              model: 'My position is a qualified yes. Tom raises a legitimate concern: every additional requirement carries a price, and students with jobs or families feel it most. His assumption that curiosity alone will lead people to explore, however, strikes me as optimistic. When grades determine scholarships, choosing an unfamiliar subject is a risk that many rational students will avoid. The issue, then, is not only whether breadth is valuable, as Elena argues, but how to make it affordable and safe to pursue. Universities could limit the requirement to two courses, grade them on a pass or fail basis, and allow them to replace electives rather than add to the total. Designed this way, a requirement would not delay graduation, and it would encourage precisely the exploration that Tom hopes will happen spontaneously.'
            },
            repeat: [
              'The evidence is compelling.',
              'This conclusion has not yet been corroborated.',
              'Memory is reconstructed each time we recall it.',
              'A large sample does not guarantee that it is representative.',
              'Rarely have researchers agreed so quickly on such a complex question.',
              'The committee insisted that the experiment be repeated under controlled conditions.',
              'Notwithstanding its limitations, the study offers a nuanced account of how expectations can shape what people remember.'
            ],
            interview: [
              'Describe a time when you changed your opinion because of new evidence.',
              'How do you judge whether a source of information is reliable?',
              'What responsibilities do researchers have when they communicate with the public?',
              'Some claim that expertise is losing its authority. To what extent do you agree?'
            ]
          }
        ]
      }
    ],
    // Teste de nivelamento: 3 por nível
    placement: [
      { level: 'A2', ...q('She ___ to class every day.', ['walk', 'walks', 'walking', 'is walk'], 1, '') },
      { level: 'A2', ...q('A "deadline" is', ['a final date to finish something', 'a kind of class', 'a library card', 'a test score'], 0, '') },
      { level: 'A2', ...q('We ___ a film last night.', ['watch', 'watches', 'watched', 'have watch'], 2, '') },
      { level: 'B1', ...q('I have lived here ___ 2019.', ['for', 'since', 'during', 'from'], 1, '') },
      { level: 'B1', ...q('If I had a car, I ___ drive to campus.', ['will', 'would', 'am', 'had'], 1, '') },
      { level: 'B1', ...q('"Drawback" means', ['advantage', 'disadvantage', 'drawing', 'return'], 1, '') },
      { level: 'B2', ...q('The results, ___ surprised everyone, were published in May.', ['that', 'which', 'what', 'who'], 1, '') },
      { level: 'B2', ...q('Water was scarce; ___, farming was limited.', ['nevertheless', 'whereas', 'consequently', 'although'], 2, '') },
      { level: 'B2', ...q('To "undermine" an argument is to', ['support it', 'weaken it', 'repeat it', 'summarize it'], 1, '') },
      { level: 'C1', ...q('Seldom ___ such a clear pattern.', ['we have seen', 'have we seen', 'we saw', 'seen we have'], 1, '') },
      { level: 'C1', ...q('It is essential that every participant ___ informed.', ['is', 'be', 'will be', 'being'], 1, '') },
      { level: 'C1', ...q('"The data corroborate the hypothesis" means the data', ['disprove it', 'support it', 'ignore it', 'complicate it'], 1, '') }
    ]
  };
})();
