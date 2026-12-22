/* Segunda leva de unidades do TOEFL iBT (uma por nível).
   Textos e questões originais, escritos para treino com base em fatos de órgãos do governo dos EUA
   (ver "source" em cada unidade). Não são textos oficiais desses órgãos, que não endossam este app.
   Não são questões da ETS. Carregar depois de en-toefl.js. */
(function () {
  const q = (p, o, a, e) => ({ p, o, a, e });
  const pack = window.PACKS['en-toefl'];
  const add = (levelId, unit) => pack.levels.find(l => l.id === levelId).units.push(unit);

  add('A2', {
    id: 'a2-3', title: 'A Lua e o céu',
    source: 'NASA Science, "Moon Phases" · science.nasa.gov/moon/moon-phases',
    vocab: [
      ['moon', 'lua', 'The moon is very bright tonight.'],
      ['sunlight', 'luz do sol', 'Plants need sunlight.'],
      ['reflect', 'refletir', 'Mirrors reflect light.'],
      ['shape', 'formato', 'The shape looks like a circle.'],
      ['half', 'metade', 'I read half of the book.'],
      ['rise', 'nascer, subir', 'Stars rise in the east.'],
      ['set', 'se pôr', 'In winter, the days are short and the sun will set early.'],
      ['dark', 'escuro', 'The room is dark.'],
      ['surface', 'superfície', 'The surface is covered with rocks.'],
      ['cycle', 'ciclo', 'The cycle starts again every month.']
    ],
    grammar: {
      title: 'Presente simples e comparativos (revisão)',
      tip: 'Fatos científicos usam o presente simples (The Moon moves around Earth). Comparativo: adjetivo curto + -er than; adjetivo longo: more ... than.',
      items: [
        q('The Moon ___ sunlight.', ['reflect', 'reflects', 'is reflect', 'reflecting'], 1, 'Fato → presente simples, 3ª pessoa com -s.'),
        q('The Moon ___ make its own light.', ['don\'t', 'isn\'t', 'doesn\'t', 'not'], 2, 'Negativa na 3ª pessoa → doesn\'t.'),
        q('A full Moon is ___ than a crescent Moon.', ['bright', 'brighter', 'more bright', 'brightest'], 1, 'Adjetivo curto → -er.'),
        q('For me, astronomy is ___ than history.', ['interestinger', 'most interesting', 'more interesting', 'interesting more'], 2, 'Adjetivo longo → more.'),
        q('Look! The Moon ___ right now.', ['rises', 'is rising', 'rise', 'rose'], 1, '"right now" → presente contínuo.')
      ]
    },
    completeWords: {
      title: 'Why the Moon changes',
      text: 'The Moon does not make its own light. We see it because it refl{ects} sunlight. The Sun always lig{hts} half of the Moon. As the Moon mo{ves} around Ea{rth}, we see diffe{rent} parts of th{at} bright ha{lf}. For th{is} reason, its sh{ape} seems to cha{nge} from ni{ght} to night.'
    },
    reading: [
      {
        title: 'The phases of the Moon', type: 'Read an Academic Passage',
        text: 'The Moon seems to change shape during the month, but it is always a ball. Half of it receives sunlight all the time. We see different amounts of that bright half as the Moon travels around Earth. Scientists name eight phases. The cycle begins with the new Moon, when we cannot see the bright side. Later we see a thin crescent, and then more light appears until the Moon is full. After that, the bright part becomes smaller again. The whole cycle takes about 29 and a half days.',
        questions: [
          q('What is the passage mainly about?', ['Why the Sun is hot', 'Why the Moon seems to change shape', 'How people traveled to the Moon', 'Why nights are cold'], 1, 'O texto explica as fases.'),
          q('How long does the whole cycle take?', ['About one week', 'About 8 days', 'About 29 and a half days', 'About one year'], 2, 'Última frase.'),
          q('When is the bright side NOT visible to us?', ['At the full Moon', 'At the new Moon', 'At the crescent', 'Every night'], 1, '"the new Moon, when we cannot see the bright side".')
        ]
      },
      {
        title: 'Notice: Night sky event', type: 'Read in Daily Life',
        text: 'ASTRONOMY CLUB – MOON NIGHT\nFriday, 7 p.m., on the field behind the science building. Telescopes are free to use. Bring a warm jacket. If the sky is cloudy, we will meet in Room 12 and watch a short film instead.',
        questions: [
          q('What should people bring?', ['A telescope', 'A warm jacket', 'A film', 'Money'], 1, '"Bring a warm jacket".'),
          q('What happens if it is cloudy?', ['The event is cancelled', 'They watch a film indoors', 'They meet on Saturday', 'They stay on the field'], 1, '"meet in Room 12 and watch a short film".')
        ]
      }
    ],
    listening: [
      {
        title: 'Choose a response', type: 'Listen and Choose a Response',
        items: [
          { audio: 'Did you see the moon last night?', q: q('Choose the best response.', ['Yes, it was really bright.', 'Yes, I will see it.', 'At the science building.', 'No, it is a planet.'], 0, 'Pergunta no passado → resposta no passado.') },
          { audio: 'Are you going to the astronomy club on Friday?', q: q('Choose the best response.', ['I went last year.', 'I would love to, but I have to work.', 'It is on the field.', 'Friday is a day.'], 1, 'Recusa educada a um convite.') },
          { audio: 'How often is there a full moon?', q: q('Choose the best response.', ['About once a month.', 'It is very full.', 'Last Tuesday.', 'In the sky.'], 0, '"How often" pede frequência.') }
        ]
      }
    ],
    sentences: [
      { context: 'Why does the Moon look bright?', answer: 'It looks bright because it reflects light from the Sun.', idea: 'Ela parece brilhante porque reflete a luz do Sol.', also: ['It looks bright because it reflects sunlight.'] },
      { context: 'When does a full Moon appear in the sky?', answer: 'It usually appears when the Sun goes down.', idea: 'Geralmente aparece quando o Sol se põe.', also: ['It usually appears when the Sun sets.'] },
      { context: 'Can I join the club?', answer: 'Yes, you can sign up at the next meeting.', idea: 'Sim, você (quem perguntou) pode se inscrever na próxima reunião.' },
      { context: 'What did you do on Friday?', answer: 'I looked at the Moon through a telescope.', idea: 'Você observou a Lua por um telescópio.' }
    ],
    writing: {
      type: 'email', minutes: 7,
      prompt: 'You want to join the Astronomy Club. Write an email to the club leader, Sam. In your email: (1) introduce yourself, (2) say why you are interested, (3) ask about the meeting times.',
      model: 'Hi Sam,\n\nMy name is Ana and I am a first-year student. I saw your notice about the Astronomy Club and I would like to join.\n\nI am interested because I often look at the sky at night, but I do not know much about the Moon and the stars. I want to learn how to use a telescope.\n\nCould you tell me when the club meets and where? I am free on most evenings.\n\nThank you,\nAna'
    },
    repeat: [
      'The moon is full tonight.',
      'The sun gives us light and heat.',
      'We can see the stars from the field.',
      'The club meets every Friday at seven.',
      'The Moon does not make its own light.',
      'Please bring a warm jacket if you want to stay outside.',
      'The shape of the Moon seems to change because it moves around Earth.'
    ],
    interview: [
      'Do you like looking at the sky at night? Why?',
      'What was the last interesting thing you saw outside?',
      'What club or activity would you like to join?',
      'Do you think science is a useful school subject? Explain.'
    ]
  });

  add('B1', {
    id: 'b1-3', title: 'Água subterrânea',
    source: 'USGS Water Science School, "What is Groundwater?" · usgs.gov/special-topics/water-science-school',
    vocab: [
      ['groundwater', 'água subterrânea', 'Many towns drink groundwater.'],
      ['supply', 'abastecimento, fornecer', 'The city needs a safe water supply.'],
      ['soak', 'encharcar, infiltrar', 'Rain can soak into dry soil.'],
      ['depth', 'profundidade', 'The depth of the well is fifty meters.'],
      ['layer', 'camada', 'A layer of clay stops the water.'],
      ['dense', 'denso', 'Granite is a dense rock.'],
      ['dissolve', 'dissolver', 'Salt will dissolve in water.'],
      ['gravity', 'gravidade', 'Water moves down because of gravity.'],
      ['recharge', 'recarga, recarregar', 'Heavy rain helps recharge the water underground.'],
      ['flow', 'fluir, fluxo', 'Rivers flow toward the sea.']
    ],
    grammar: {
      title: 'Present perfect e condicionais (revisão)',
      tip: 'Present perfect: passado sem data definida ou que continua (since, for, already, yet). Condicional real: If + presente, will. Hipotética: If + passado, would.',
      items: [
        q('The level of the well ___ since last summer.', ['fell', 'has fallen', 'falls', 'is falling down'], 1, '"since" → present perfect.'),
        q('The team ___ the water last Monday.', ['has tested', 'tested', 'tests', 'has been test'], 1, '"last Monday" → passado simples.'),
        q('If it rains a lot this spring, the water table ___.', ['rose', 'would rise', 'will rise', 'rising'], 2, 'Condicional real → will.'),
        q('If the rock were not porous, water ___ through it.', ['will not move', 'would not move', 'does not move', 'has not moved'], 1, 'Hipótese → would.'),
        q('Scientists have not finished the survey ___.', ['already', 'since', 'yet', 'ago'], 2, 'Em negativas → yet.')
      ]
    },
    completeWords: {
      title: 'Water under our feet',
      text: 'Much of the fresh water on Earth is hidden under the ground. When it rains, some wa{ter} soaks into the so{il}. Gravity pul{ls} it down until it reac{hes} rock that is alre{ady} full. The to{p} of this fu{ll} zone is cal{led} the water ta{ble}. People dig we{lls} to reach th{is} supply.'
    },
    reading: [
      {
        title: 'Where groundwater goes', type: 'Read an Academic Passage',
        text: 'Groundwater is easy to overlook because we cannot see it, yet the ground holds about 100 times more fresh water than all the rivers and freshwater lakes in the world. It begins as rain or snow that soaks into the soil and moves downward until it reaches rock whose pores and cracks are already full of water. The type of rock matters. Sandstone and fractured rock can hold large amounts, whereas dense granite holds very little. Groundwater does not stay still forever. It moves slowly and eventually returns to streams, lakes and oceans. The journey can be very different in length: shallow water may be only hours old, while water that has traveled deep underground may be thousands of years old.',
        questions: [
          q('What is the passage mainly about?', ['How to build a well', 'How groundwater is stored and moves', 'Why oceans are salty', 'How granite is formed'], 1, 'Armazenamento e movimento.'),
          q('Which rock holds very little water?', ['Sandstone', 'Fractured rock', 'Dense granite', 'All rocks hold the same'], 2, '"dense granite holds very little".'),
          q('The word "overlook" is closest in meaning to', ['ignore', 'watch', 'measure', 'use'], 0, 'overlook = deixar de notar.'),
          q('What can be inferred about very old groundwater?', ['It has probably traveled deep', 'It is always near the surface', 'It comes from the ocean', 'It cannot move'], 0, 'Água profunda é a de milhares de anos.')
        ]
      },
      {
        title: 'Email: Water interruption', type: 'Read in Daily Life',
        text: 'Dear residents,\nThe water supply to Oak Hall will be off on Tuesday from 8 a.m. to noon while workers replace an old pump. Please fill a bottle the night before. Showers on the ground floor of the gym will stay open.\n— Housing Office',
        questions: [
          q('Why will the water be off?', ['A pump is being replaced', 'There is a storm', 'The water is being tested', 'The gym is closed'], 0, '"replace an old pump".'),
          q('Where can residents shower on Tuesday morning?', ['In Oak Hall', 'At the gym', 'At the Housing Office', 'Nowhere'], 1, '"Showers on the ground floor of the gym".')
        ]
      }
    ],
    listening: [
      {
        title: 'Talk: The water table', type: 'Listen to an Academic Talk',
        items: [
          { audio: 'Picture two sponges, one on top of the other. Pour water on the top sponge and it moves down into the second one. Now put a sheet of plastic between them. The water cannot go down, so it spreads sideways and comes out at the edges. Some layers of rock behave like that plastic.', q: q('What does the sheet of plastic represent?', ['A dense rock layer', 'A river', 'A rain cloud', 'A well'], 0, 'Camada que não deixa a água descer.') },
          { audio: 'That sideways movement is one reason rivers can keep flowing during weeks without rain. They are being fed from below and from the side.', q: q('Why can rivers flow during dry weeks?', ['They receive melted ice only', 'Groundwater keeps feeding them', 'People pump water into them', 'They stop losing water'], 1, '"They are being fed from below".') }
        ]
      }
    ],
    sentences: [
      { context: 'Where does your town get its water?', answer: 'Most of it comes from wells outside the city.', idea: 'A maior parte vem de poços fora da cidade.' },
      { context: 'Why is the lecture about rocks?', answer: 'The type of rock decides how much water it can hold.', idea: 'O tipo de rocha determina quanta água ela pode armazenar.', also: ['The type of rock determines how much water it can hold.'] },
      { context: 'Have you done the reading?', answer: 'Yes, I have already finished the chapter on wells.', idea: 'Sim, você já terminou o capítulo sobre poços.', also: ['Yes, I have already finished the chapter about wells.'] },
      { context: 'What would happen without rain?', answer: 'The water table would slowly go down.', idea: 'O lençol freático baixaria lentamente.', also: ['The water table would go down slowly.'] }
    ],
    writing: {
      type: 'discussion', minutes: 10,
      prompt: 'Professor: Some towns limit how much water people can use during dry months. Is this a fair policy? Share your opinion.\n\nLucia: Yes. Water underground takes time to return, so everyone should save it.\n\nOmar: Limits on homes are unfair if farms and factories use much more.\n\nWrite a post of at least 100 words that answers the professor and adds something new.',
      model: 'I think limits are fair, but only if they apply to every large user, which is where I agree with Omar. Lucia is right that water underground does not return immediately, so waiting until wells are empty would be a mistake. However, asking families to take shorter showers while others water huge fields at midday would feel unjust, and people might simply ignore the rule. My suggestion is to publish how much each sector uses every month. When residents can see that factories and farms are also saving water, they are more likely to cooperate. In addition, the town could repair old pipes, since leaks waste water that nobody enjoys.'
    },
    repeat: [
      'The water is clean.',
      'Rain soaks into the soil slowly.',
      'Some rocks can hold a lot of water.',
      'The town has used this well for twenty years.',
      'Water moves downward because of the force of gravity.',
      'If we waste water in summer, there may not be enough in autumn.',
      'Although we cannot see it, a large amount of fresh water is stored beneath our feet.'
    ],
    interview: [
      'Where does the water you use at home come from?',
      'What do you do to save water?',
      'Tell me about a time when you had no water or electricity.',
      'Should water be free for everyone? Why or why not?'
    ]
  });

  add('B2', {
    id: 'b2-2', title: 'Recifes de coral',
    source: 'NOAA National Ocean Service, "What is coral bleaching?" · oceanservice.noaa.gov/facts/coral_bleach.html',
    vocab: [
      ['reef', 'recife', 'The reef shelters thousands of fish.'],
      ['algae', 'algas', 'Tiny algae live inside the coral.'],
      ['tissue', 'tecido (biológico)', 'The algae live in the tissue of the animal.'],
      ['expel', 'expelir', 'Stressed corals expel their partners.'],
      ['bleach', 'branquear', 'Hot water can bleach a whole reef.'],
      ['recover', 'recuperar-se', 'Some colonies recover within months.'],
      ['susceptible', 'suscetível', 'Weak organisms are susceptible to disease.'],
      ['runoff', 'escoamento superficial', 'Runoff carries pollutants into the sea.'],
      ['severe', 'grave, severo', 'The damage was severe.'],
      ['prolonged', 'prolongado', 'Prolonged stress can be fatal.'],
      ['shallow', 'raso', 'These animals grow in shallow water.'],
      ['exposure', 'exposição', 'Exposure to air at low tide causes harm.']
    ],
    grammar: {
      title: 'Passiva e orações relativas (revisão)',
      tip: 'Passiva: be (no tempo certo) + particípio. Relativas: which para coisas (inclusive após vírgula), whose para posse, where para lugar, who para pessoas.',
      items: [
        q('The algae ___ by the coral when the water gets too warm.', ['expel', 'are expelled', 'are expelling', 'expelled'], 1, 'Sujeito sofre a ação → passiva.'),
        q('Many reefs ___ by warm water in recent decades.', ['have damaged', 'have been damaged', 'were damaging', 'are damage'], 1, 'Present perfect passivo.'),
        q('Corals, ___ are animals, are often mistaken for rocks.', ['that', 'who', 'which', 'whose'], 2, 'Após vírgula → which.'),
        q('A coral ___ algae have left turns white.', ['which', 'whose', 'who', 'where'], 1, 'Posse → whose.'),
        q('The bay ___ the study was conducted is very shallow.', ['which', 'whose', 'where', 'what'], 2, 'Lugar → where.')
      ]
    },
    completeWords: {
      title: 'A partnership under stress',
      text: 'Corals depend on tiny algae that live inside their bodies. These alg{ae} provide most of the co{ral}\'s food and also gi{ve} it col{or}. When the water bec{omes} too warm, the partner{ship} breaks do{wn}. The coral then exp{els} the algae and tur{ns} white. It is not dead, b{ut} it is weak{ened} and can easily become ill.'
    },
    reading: [
      {
        title: 'Coral bleaching', type: 'Read an Academic Passage',
        text: 'A healthy coral owes much of its color, and most of its food, to microscopic algae living in its tissues. When conditions change sharply, the coral may expel these algae, leaving its pale skeleton visible through transparent tissue. This process is known as bleaching. Unusually warm water is the main cause, but it is not the only one: polluted runoff, intense sunlight, extremely low tides and even unusually cold water can produce the same response. A bleached coral is not necessarily dead. If the stress ends soon enough, the algae can return and the colony may recover. If the stress continues, however, the coral starves and becomes more vulnerable to disease. The scale of the problem can be striking. In 2005, the United States lost half of its coral reefs in the Caribbean in a single year, after a period of exceptionally high water temperatures.',
        questions: [
          q('What happens during bleaching?', ['Corals produce more algae', 'Corals expel the algae living in them', 'Corals move to deeper water', 'The skeleton dissolves'], 1, 'Definição na 2ª frase.'),
          q('Why does the author mention cold water?', ['To show that heat is not the only trigger', 'To deny that oceans are warming', 'To explain how corals reproduce', 'To describe winter tourism'], 0, 'Lista de outras causas.'),
          q('The word "starves" is closest in meaning to', ['lacks food', 'grows quickly', 'changes color', 'sinks'], 0, 'Sem as algas, falta alimento.'),
          q('What can be inferred about a bleached reef?', ['It is certainly lost', 'Its future depends partly on how long the stress lasts', 'It will recover within a day', 'It no longer needs algae'], 1, 'Recupera se o estresse acabar a tempo.')
        ]
      },
      {
        title: 'Post: Volunteer survey', type: 'Read in Daily Life',
        text: 'MARINE LAB – VOLUNTEERS NEEDED\nWe are looking for students to sort underwater photographs from last month\'s reef survey. No diving experience is required. A two-hour training session takes place on Monday, and volunteers are expected to give at least three hours a week. Email Dr. Ruiz by Friday.',
        questions: [
          q('What will volunteers do?', ['Dive to the reef', 'Sort photographs', 'Teach a class', 'Repair equipment'], 1, '"sort underwater photographs".'),
          q('What is required of volunteers?', ['Diving experience', 'At least three hours a week', 'A science degree', 'Their own camera'], 1, '"at least three hours a week".')
        ]
      }
    ],
    listening: [
      {
        title: 'Conversation: Choosing a paper topic', type: 'Listen to a Conversation',
        items: [
          { audio: 'A: I was going to write that bleached coral is dead coral. B: I would change that. Bleaching means the coral has lost its algae. It is weakened, but it can recover. A: So death is possible, not automatic. B: Right, and the interesting question is what makes the difference.', q: q('What mistake does the second speaker correct?', ['That bleaching always means death', 'That corals are animals', 'That algae give corals color', 'That warm water matters'], 0, 'Branqueado não é morto.') },
          { audio: 'A: Where would you start? B: Look at how long the warm period lasted at two different sites. If one reef recovered and the other did not, duration may be part of the explanation.', q: q('What does the second speaker suggest comparing?', ['The color of the fish', 'How long the heat lasted at two sites', 'The cost of two surveys', 'The age of two students'], 1, '"how long the warm period lasted".') }
        ]
      }
    ],
    sentences: [
      { context: 'Why did the coral turn white?', answer: 'It lost the algae that give it its color.', idea: 'Ele perdeu as algas que lhe dão cor.' },
      { context: 'Have you seen the survey results?', answer: 'Yes, the damage was less severe than we had expected.', idea: 'Sim, o dano foi menos grave do que esperávamos.', also: ['Yes, the damage was less severe than we expected.'] },
      { context: 'Who can join the project?', answer: 'Anyone who is able to spend three hours a week in the lab.', idea: 'Qualquer pessoa que possa passar três horas por semana no laboratório.', also: ['Anyone who can spend three hours a week in the lab.'] },
      { context: 'Is warm water the only cause?', answer: 'No, pollution carried by runoff can also harm a reef.', idea: 'Não, a poluição levada pelo escoamento também pode prejudicar um recife.' }
    ],
    writing: {
      type: 'discussion', minutes: 10,
      prompt: 'Professor: Money for conservation is limited. Should it go mainly to protecting reefs that are still healthy, or to restoring damaged ones? Explain your view.\n\nHana: Protect the healthy ones. Prevention is cheaper.\n\nDiego: Damaged reefs need help now, or they will disappear.\n\nWrite a post of at least 100 words that states your position and contributes a new idea.',
      model: 'I would give priority to healthy reefs, although not for the reason of cost alone. Hana is right that prevention is usually cheaper, but what matters most to me is whether an effort can last. Restoring a reef where runoff still pours in is likely to fail, because the conditions that caused the damage remain. For that reason, I suggest choosing sites according to their local threats. Diego\'s concern can then be addressed: a damaged reef whose water quality has already improved deserves support, since it has a real chance to recover. In short, the key question is not how healthy a reef looks today but whether we can reduce the pressures it will face tomorrow.'
    },
    repeat: [
      'The reef is in danger.',
      'Warm water is the main cause of bleaching.',
      'A bleached coral is not necessarily dead.',
      'Scientists monitor water temperature using satellites.',
      'Prolonged stress makes the colony more susceptible to disease.',
      'The photographs that were taken last month are being sorted by volunteers.',
      'If the conditions improve quickly enough, the algae may return and the coral can recover.'
    ],
    interview: [
      'Have you ever visited the sea or a river? Describe what you saw.',
      'Would you volunteer for a science project? Why?',
      'What do you think is the most serious environmental problem today?',
      'Should tourists be kept away from fragile places? Explain your opinion.'
    ]
  });

  add('C1', {
    id: 'c1-2', title: 'Acidificação dos oceanos',
    source: 'NOAA National Ocean Service, "What is Ocean Acidification?" · oceanservice.noaa.gov/facts/acidification.html',
    vocab: [
      ['acidification', 'acidificação', 'Ocean acidification alters seawater chemistry.'],
      ['uptake', 'absorção, captação', 'The uptake of carbon dioxide lowers the pH.'],
      ['concentration', 'concentração', 'The concentration of the gas has risen.'],
      ['abundant', 'abundante', 'Iron is abundant in the crust.'],
      ['impair', 'prejudicar', 'Noise can impair concentration.'],
      ['calcify', 'calcificar', 'Some organisms calcify to build protection.'],
      ['predator', 'predador', 'The fish failed to notice the predator.'],
      ['livelihood', 'meio de subsistência', 'Their livelihood depends on fishing.'],
      ['estuary', 'estuário', 'An estuary is where a river meets the sea.'],
      ['cascade', 'propagar-se em cadeia', 'The losses may cascade through the food web.']
    ],
    grammar: {
      title: 'Inversão e hedging (revisão)',
      tip: 'Após "only", "rarely", "not until" no início da frase, há inversão. Após "it is essential that", verbo na base. Prefira may, appear to, suggest a afirmações absolutas.',
      items: [
        q('Only recently ___ to receive wide public attention.', ['the problem has begun', 'has the problem begun', 'the problem began', 'begun has the problem'], 1, '"Only recently" → inversão.'),
        q('It is essential that the pH ___ over long periods.', ['is measured', 'be measured', 'will be measured', 'measures'], 1, 'Subjuntivo passivo: be + particípio.'),
        q('Not until the data were compared ___ clear.', ['the trend became', 'did the trend become', 'became the trend', 'the trend did become'], 1, '"Not until" → did + sujeito + base.'),
        q('Which sentence is most appropriately hedged?', ['Acidification will destroy all marine life.', 'Acidification may disrupt parts of the food web.', 'Acidification obviously ruins the ocean.', 'Nobody can doubt that every fish will vanish.'], 1, 'Cautela com "may".'),
        q('___ emissions to continue rising, the effects would likely intensify.', ['If', 'Were', 'Should', 'Had'], 1, 'Condicional invertida: Were + sujeito + to.')
      ]
    },
    completeWords: {
      title: 'A change in chemistry',
      text: 'The ocean absorbs roughly thirty percent of the carbon dioxide released into the air. This serv{ice} slows the war{ming} of the atmos{phere}, but it is not with{out} consequences. Once dissol{ved}, the gas trig{gers} reactions that incr{ease} acidity and red{uce} the avail{able} building mate{rial} for shel{ls}.'
    },
    reading: [
      {
        title: 'The other consequence of carbon emissions', type: 'Read an Academic Passage',
        text: 'Discussions of carbon dioxide usually center on rising temperatures, yet the gas has a second, less visible consequence. The ocean takes up about 30 percent of the carbon dioxide released into the atmosphere, so that as atmospheric levels climb, so do levels in seawater. There the gas participates in a series of reactions that raise the concentration of hydrogen ions. The water becomes more acidic, and carbonate ions become relatively scarce. The latter change matters because carbonate is a building block of shells and coral skeletons; oysters, sea urchins and many plankton may therefore struggle to form or maintain their structures. The repercussions are not confined to organisms that calcify. Certain fish, for instance, appear less able to detect predators in more acidic water. Because species are linked through the food web, harm to some may cascade to others, including, ultimately, the human communities whose diets and incomes depend on them.',
        questions: [
          q('What is the author\'s main purpose?', ['To explain a chemical change and its wider effects', 'To argue that warming is not real', 'To describe how oysters are farmed', 'To compare two oceans'], 0, 'Química e consequências.'),
          q('Why are fish mentioned?', ['To show effects extend beyond shell-building organisms', 'To show they build skeletons of carbonate', 'To prove they benefit from acidity', 'To question the earlier claim'], 0, '"not confined to organisms that calcify".'),
          q('The word "repercussions" is closest in meaning to', ['consequences', 'repetitions', 'measurements', 'solutions'], 0, 'repercussions = consequências.'),
          q('The phrase "appear less able" mainly serves to', ['express caution about the finding', 'show the finding is false', 'give an order', 'introduce a definition'], 0, 'Hedging.')
        ]
      }
    ],
    listening: [
      {
        title: 'Talk: Why "more acidic" can mislead', type: 'Listen to an Academic Talk',
        items: [
          { audio: 'When people hear that the ocean is becoming acidic, some imagine water that would burn your skin. That is not what the term means. It describes a fall in pH over a long period. The sea is not turning into vinegar. But do not let that reassure you too much, because organisms can be sensitive to shifts that a swimmer would never notice.', q: q('What is the speaker\'s main point?', ['The change is not harsh to people but still matters', 'The ocean is now dangerous to swim in', 'The term should be abandoned', 'Swimmers cause the change'], 0, 'Não queima a pele, mas afeta organismos.') },
          { audio: 'So when you write about this, I would be careful with two opposite errors: dramatizing the chemistry, and dismissing the biology.', q: q('What does the speaker advise?', ['Avoid both exaggeration and dismissal', 'Write only about chemistry', 'Use dramatic language', 'Ignore biology'], 0, '"two opposite errors".') }
        ]
      }
    ],
    sentences: [
      { context: 'Is acidification the same as warming?', answer: 'No, although both are linked to rising carbon dioxide.', idea: 'Não, embora ambos estejam ligados ao aumento do dióxido de carbono.' },
      { context: 'Why should fishing towns care?', answer: 'Their income may suffer if the food web is disrupted.', idea: 'A renda delas pode sofrer se a cadeia alimentar for afetada.', also: ['Their income might suffer if the food web is disrupted.'] },
      { context: 'What did the lecturer warn against?', answer: 'She warned us not to overstate what the evidence shows.', idea: 'Ela nos alertou a não exagerar o que as evidências mostram.' },
      { context: 'Is the effect limited to shellfish?', answer: 'Apparently not, since some fish seem to be affected as well.', idea: 'Aparentemente não, já que alguns peixes também parecem ser afetados.', also: ['Apparently not, because some fish seem to be affected too.'] }
    ],
    writing: {
      type: 'discussion', minutes: 10,
      prompt: 'Professor: Public attention goes mostly to global warming, much less to ocean acidification. Should scientists communicate the two together or separately? Give a reasoned position.\n\nRavi: Together. They share a cause, so one message is clearer.\n\nIngrid: Separately. Combining them hides what is specific about the ocean.\n\nWrite a post of at least 120 words that engages with at least one classmate and adds a new consideration.',
      model: 'I would combine them at the start and separate them soon afterwards. Ravi is right that a shared cause gives audiences something to hold on to: reducing carbon dioxide addresses both problems. Yet Ingrid identifies a real risk. If acidification is presented merely as another item in a list about climate, people may assume that anything which lowers temperatures will also protect shellfish. That would not necessarily be the case, since a measure that reflected sunlight without removing carbon dioxide would leave the chemistry of seawater largely unchanged. A further consideration is the audience. A coastal community that depends on oysters is likely to engage more with a specific account of its own waters than with a global message. Communicators should therefore begin with the common cause and then turn to the particular stakes for the people listening.'
    },
    repeat: [
      'The ocean absorbs carbon dioxide.',
      'Carbonate ions are becoming relatively less abundant.',
      'Some organisms may struggle to build their shells.',
      'Not until recently did this issue receive much public attention.',
      'The repercussions are not confined to organisms that build shells.',
      'It is essential that such changes be monitored over long periods of time.',
      'Because species are linked through the food web, damage to one group may eventually affect many others.'
    ],
    interview: [
      'Why do you think some environmental problems receive less attention than others?',
      'How should scientists explain uncertainty to the public?',
      'To what extent should individuals change their habits to reduce emissions?',
      'Should governments compensate communities that lose their livelihoods to environmental change? Why?'
    ]
  });
})();
