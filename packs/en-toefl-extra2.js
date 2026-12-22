/* Terceira leva de unidades do TOEFL iBT (uma por nível).
   Textos e questões originais, escritos para treino com base em fatos de órgãos do governo dos EUA
   (ver "source" em cada unidade). Esses órgãos não revisaram nem endossam o conteúdo.
   Não são questões da ETS. Carregar depois de en-toefl.js. */
(function () {
  const q = (p, o, a, e) => ({ p, o, a, e });
  const pack = window.PACKS['en-toefl'];
  const add = (levelId, unit) => pack.levels.find(l => l.id === levelId).units.push(unit);
  const s = (context, idea, answer, also) => ({ context, idea, answer, also });

  add('A2', {
    id: 'a2-4', title: 'As estações do ano',
    source: 'NASA Space Place, "What Causes the Seasons?" · spaceplace.nasa.gov/seasons',
    vocab: [
      ['season', 'estação do ano', 'Summer is my favorite season.'],
      ['tilt', 'inclinação, inclinar', 'The tilt of the Earth is important.'],
      ['orbit', 'órbita, orbitar', 'The orbit takes one year.'],
      ['axis', 'eixo', 'The Earth turns on its axis.'],
      ['distance', 'distância', 'The distance is very large.'],
      ['toward', 'em direção a', 'She walked toward the door.'],
      ['weather', 'tempo (clima)', 'The weather is nice today.'],
      ['warm', 'quente, morno', 'Spring days are warm.'],
      ['direct', 'direto', 'Do not look at direct light from the sun.'],
      ['cause', 'causar, causa', 'Ice can cause accidents.']
    ],
    grammar: {
      title: 'Presente simples x contínuo (revisão)',
      tip: 'Fatos e rotinas → presente simples. O que acontece agora → be + verbo-ing.',
      items: [
        q('The Earth ___ around the Sun.', ['move', 'moves', 'is move', 'moving'], 1, 'Fato → presente simples.'),
        q('___ the seasons change in your city?', ['Does', 'Do', 'Are', 'Is'], 1, '"the seasons" é plural → Do.'),
        q('It is December and the days ___ longer in Brazil.', ['get', 'are getting', 'gets', 'is getting'], 1, 'Mudança em andamento → contínuo.'),
        q('July in Canada is ___ than January.', ['warm', 'warmer', 'more warm', 'warmest'], 1, 'Adjetivo curto → -er.')
      ]
    },
    completeWords: {
      title: 'A tilted planet',
      text: 'The Earth does not stand straight. It is til{ted} as it goes arou{nd} the Sun. For part of the ye{ar}, the north poi{nts} toward the S{un}. Then the no{rth} gets more dir{ect} light, and the da{ys} are lo{nger}. This is sum{mer} there, while the south has win{ter}.'
    },
    reading: [
      {
        title: 'Why we have seasons', type: 'Read an Academic Passage',
        text: 'Many people think summer comes when the Earth is close to the Sun. This is not correct. The Earth is actually closest to the Sun in January. The real reason is that the Earth is tilted. During part of the year, the northern half leans toward the Sun. Sunlight there is more direct, so it is summer. At the same time, the southern half leans away and has winter. Six months later, the situation is the opposite.',
        questions: [
          q('What causes the seasons?', ['The distance from the Sun', 'The tilt of the Earth', 'The Moon', 'The clouds'], 1, '"the Earth is tilted".'),
          q('When is the Earth closest to the Sun?', ['In July', 'In January', 'In March', 'In September'], 1, '"closest to the Sun in January".'),
          q('When the north has summer, the south has', ['summer', 'spring', 'winter', 'no season'], 2, '"leans away and has winter".')
        ]
      },
      {
        title: 'Notice: Summer hours', type: 'Read in Daily Life',
        text: 'SPORTS CENTER – SUMMER HOURS\nFrom December 15, the pool will open at 6 a.m. instead of 8 a.m. It will close at the usual time, 9 p.m. Please bring your own towel.',
        questions: [
          q('What changes on December 15?', ['The closing time', 'The opening time', 'The price', 'The location'], 1, 'Abre às 6 em vez de 8.'),
          q('What must visitors bring?', ['A towel', 'A ticket', 'Water', 'A photo'], 0, '"bring your own towel".')
        ]
      }
    ],
    listening: [
      {
        title: 'Choose a response', type: 'Listen and Choose a Response',
        items: [
          { audio: 'What is your favorite season?', q: q('Choose the best response.', ['I like autumn best.', 'It is rainy today.', 'In the orbit.', 'Yes, I do.'], 0, 'Pergunta sobre preferência.') },
          { audio: 'Do you think it will rain this afternoon?', q: q('Choose the best response.', ['It rained yesterday.', 'Probably, so take an umbrella.', 'The afternoon is long.', 'I am raining.'], 1, 'Previsão + conselho.') },
          { audio: 'How long does one orbit around the Sun take?', q: q('Choose the best response.', ['About a year.', 'Very far.', 'It is round.', 'Last year.'], 0, '"How long" → duração.') }
        ]
      }
    ],
    sentences: [
      s('What is your favorite season?', 'Sua estação favorita é o verão, porque você gosta do tempo quente.', 'My favorite season is summer because I like warm weather.', ['My favorite season is summer because I like the warm weather.', 'I like summer best because I like warm weather.']),
      s('Why do we have seasons?', 'Temos estações porque a Terra é inclinada.', 'We have seasons because the Earth is tilted.', ['We have seasons because Earth is tilted.']),
      s('Is it cold in your city now?', 'Não, está muito quente esta semana.', 'No, it is very hot this week.', ['No, it is very warm this week.']),
      s('What do you do in winter?', 'Você costuma ficar em casa e ler livros.', 'I usually stay at home and read books.', ['I usually stay home and read books.'])
    ],
    writing: {
      type: 'email', minutes: 7,
      prompt: 'A friend from another country wants to visit you. Write an email. In your email: (1) say which season is best for a visit, (2) describe the weather, (3) suggest one thing to do together.',
      model: 'Hi Tom,\n\nI am so happy that you want to visit! I think the best time is in April, because it is not too hot and it does not rain very much.\n\nThe days are usually sunny and the nights are cool, so bring light clothes and one jacket.\n\nWe could walk in the big park near my house and have lunch there. Would you like that?\n\nSee you soon,\nAna'
    },
    repeat: [
      'It is very warm today.',
      'Summer is my favorite season.',
      'The Earth goes around the Sun.',
      'The days are longer in the summer.',
      'The pool opens at six in the morning.',
      'We have seasons because the Earth is tilted.',
      'When it is summer in the north, it is winter in the south.'
    ],
    interview: [
      'Which season do you like best? Why?',
      'What is the weather like where you live?',
      'What do you usually do on a very hot day?',
      'Would you like to live in a country with snow? Explain.'
    ]
  });

  add('B1', {
    id: 'b1-4', title: 'As marés',
    source: 'NOAA National Ocean Service, "What are tides?" e "Spring and neap tides" · oceanservice.noaa.gov/facts/tides.html',
    vocab: [
      ['tide', 'maré', 'The tide is coming in.'],
      ['coast', 'litoral', 'They live on the coast.'],
      ['pull', 'puxar, atração', 'You can feel the pull of the rope.'],
      ['range', 'amplitude, variação', 'The range of prices is wide.'],
      ['occur', 'ocorrer', 'Storms often occur in March.'],
      ['reliable', 'confiável', 'This clock is very reliable.'],
      ['shore', 'margem, costa', 'We walked along the shore.'],
      ['slightly', 'ligeiramente', 'The test was slightly harder this time.'],
      ['average', 'média', 'The average age is twenty.'],
      ['predict', 'prever', 'Nobody can predict the future.']
    ],
    grammar: {
      title: 'Condicionais (revisão)',
      tip: 'Zero: If + presente, presente (fatos). Real: If + presente, will. Hipotética: If + passado, would.',
      items: [
        q('If the Moon is full, the tidal range ___ larger.', ['is', 'would be', 'was', 'were'], 0, 'Fato geral → presente.'),
        q('If we leave now, we ___ the low tide.', ['catch', 'will catch', 'caught', 'would caught'], 1, 'Condicional real.'),
        q('If I lived on the coast, I ___ every day.', ['will swim', 'would swim', 'swim', 'swam'], 1, 'Hipótese → would.'),
        q('The team has measured the tide ___ 1990.', ['for', 'since', 'during', 'in'], 1, 'Ponto de partida → since.')
      ]
    },
    completeWords: {
      title: 'The moving sea',
      text: 'Along most coasts, the sea rises and falls every day. These chan{ges} are cal{led} tides. They are cau{sed} mainly by the pu{ll} of the Mo{on}, with he{lp} from the Sun. When the wat{er} reaches its hig{hest} point, we call it high ti{de}. Later it go{es} down ag{ain}.'
    },
    reading: [
      {
        title: 'Spring and neap tides', type: 'Read an Academic Passage',
        text: 'Despite their name, spring tides have nothing to do with the season of spring. The term refers to water "springing forth." Spring tides occur twice each lunar month, around the new moon and the full moon, when the Sun and the Moon are roughly in line with the Earth. Their pulls combine, so high tides are slightly higher than average and low tides slightly lower. About seven days later come neap tides. At that time the Sun and the Moon are at right angles to each other, and their effects partly cancel. The difference between high and low water is therefore smaller.',
        questions: [
          q('When do spring tides occur?', ['Only in spring', 'Around the new and full moon', 'When the Moon is half full', 'Once a year'], 1, '"around the new moon and the full moon".'),
          q('What happens during neap tides?', ['The pulls of Sun and Moon add up', 'The difference between high and low water is smaller', 'There is no tide', 'The sea freezes'], 1, 'Última frase.'),
          q('The word "roughly" is closest in meaning to', ['approximately', 'violently', 'never', 'exactly'], 0, 'roughly = aproximadamente.'),
          q('Why does the author mention the name "spring tides"?', ['To prevent a misunderstanding', 'To describe flowers', 'To compare two oceans', 'To explain the calendar'], 0, 'Não tem relação com a primavera.')
        ]
      },
      {
        title: 'Message: Field trip', type: 'Read in Daily Life',
        text: 'Hello everyone,\nOur beach field trip has moved from 2 p.m. to 9 a.m. on Saturday so that we can study the rocks at low tide. Meet at the main gate fifteen minutes early. Wear shoes that can get wet.\n— Prof. Silva',
        questions: [
          q('Why was the time changed?', ['To see the rocks at low tide', 'Because of rain', 'The bus is late', 'The beach is closed'], 0, '"so that we can study the rocks at low tide".'),
          q('What time should students arrive?', ['9:00', '8:45', '2:00', '9:15'], 1, 'Quinze minutos antes das 9.')
        ]
      }
    ],
    listening: [
      {
        title: 'Talk: Tides as waves', type: 'Listen to an Academic Talk',
        items: [
          { audio: 'You may picture a tide as the water simply going up and down at the beach. But a tide is really a very long wave. It begins out in the open ocean and moves toward the coast. When the top of that wave reaches you, you see high tide.', q: q('What is the speaker\'s main point?', ['A tide is a very long wave', 'Beaches are dangerous', 'Tides only happen at night', 'Waves are caused by wind only'], 0, '"a tide is really a very long wave".') },
          { audio: 'And the bottom of the wave is what we call low tide. So the height difference between the two is the tidal range.', q: q('What is the tidal range?', ['The length of the beach', 'The difference in height between high and low tide', 'The time between two waves', 'The depth of the ocean'], 1, 'Definição na segunda frase.') }
        ]
      }
    ],
    sentences: [
      s('What causes the tides?', 'Elas são causadas principalmente pela atração da Lua.', 'They are caused mainly by the pull of the Moon.', ['They are mainly caused by the pull of the Moon.', "They are caused mainly by the Moon's pull.", "They are mainly caused by the Moon's pull."]),
      s('Have you ever seen a very low tide?', 'Sim, eu vi uma no verão passado.', 'Yes, I saw one last summer.', ['Yes, I have seen one. I saw it last summer.']),
      s('Why do we have to leave early?', 'Se chegarmos tarde, a água terá coberto as pedras.', 'If we arrive late, the water will have covered the rocks.', ['If we get there late, the water will have covered the rocks.']),
      s('Is the tide table useful?', 'Sim, ela ajuda os pescadores a planejar o dia.', 'Yes, it helps fishermen plan their day.', ['Yes, it helps fishers plan their day.', 'Yes, it helps fishermen to plan their day.'])
    ],
    writing: {
      type: 'discussion', minutes: 10,
      prompt: 'Professor: Should coastal towns limit new buildings close to the shore? Share your opinion.\n\nCarla: Yes. High water can damage houses.\n\nBen: Tourism needs buildings near the beach, and many people depend on it.\n\nWrite a post of at least 100 words that answers the professor and adds something new.',
      model: 'I would limit new buildings, although Ben is right that tourism supports many families. The point is that a hotel damaged by high water also stops giving people jobs. Instead of banning construction completely, towns could require a minimum distance from the shore and publish maps of the areas that flood most often. For example, restaurants could use light wooden structures that are removed during the stormy months, while large buildings would stand farther back. Another advantage that nobody mentioned is that an open beach is exactly what visitors come to see. Protecting it may therefore help the local economy rather than harm it.'
    },
    repeat: [
      'The tide is low now.',
      'We walked along the shore.',
      'High tide will arrive at three.',
      'The pull of the Moon causes most tides.',
      'Spring tides happen twice every lunar month.',
      'Please wear shoes that can get wet on the rocks.',
      'When the Sun and the Moon are in line, their pulls add to each other.'
    ],
    interview: [
      'Do you prefer the beach or the mountains? Why?',
      'Describe a trip to a place with water that you remember well.',
      'How do you usually plan an outdoor activity?',
      'Do you think more people should live near the coast? Explain.'
    ]
  });

  add('B2', {
    id: 'b2-3', title: 'Terremotos e placas',
    source: 'USGS, "What is an earthquake and what causes them to happen?" · usgs.gov/faqs',
    vocab: [
      ['earthquake', 'terremoto', 'The earthquake lasted less than a minute.'],
      ['fault', 'falha geológica', 'The town was built near a fault.'],
      ['slip', 'deslizar, escorregar', 'The rocks suddenly slip.'],
      ['friction', 'atrito', 'The friction holds the two sides together.'],
      ['stress', 'tensão', 'The stress builds for many years.'],
      ['release', 'liberar', 'The rocks release energy.'],
      ['crust', 'crosta', 'The crust is thin under the ocean.'],
      ['boundary', 'limite, fronteira', 'The river forms a natural boundary.'],
      ['creep', 'deslizamento lento', 'Some faults creep a little every year.'],
      ['aftershock', 'réplica (abalo)', 'An aftershock damaged the bridge.']
    ],
    grammar: {
      title: 'Passiva (revisão) e orações de resultado',
      tip: 'Passiva: be + particípio. Resultado: so + adjetivo + that; such + (a) + substantivo + that.',
      items: [
        q('Energy ___ when a fault slips.', ['releases', 'is released', 'is releasing', 'release'], 1, 'Passiva no presente.'),
        q('The old bridge ___ by an aftershock last year.', ['damaged', 'was damaged', 'has damaging', 'is damage'], 1, 'Passado → was + particípio.'),
        q('The shaking was ___ strong that windows broke.', ['such', 'so', 'too', 'very'], 1, 'so + adjetivo + that.'),
        q('It was ___ a powerful event that people felt it far away.', ['so', 'such', 'as', 'much'], 1, 'such + a + adjetivo + substantivo.'),
        q('Strain may ___ for hundreds of years.', ['be accumulated', 'accumulating', 'accumulates', 'to accumulate'], 0, 'Modal + be + particípio.')
      ]
    },
    completeWords: {
      title: 'When rocks give way',
      text: 'The outer part of the Earth is broken into large plates that move very slowly. At their ed{ges}, the ro{cks} often get st{uck} because of fric{tion}. The pla{tes} keep mov{ing}, so str{ess} builds up. When it fin{ally} overcomes the fric{tion}, the fault sli{ps} and ener{gy} travels as waves.'
    },
    reading: [
      {
        title: 'Why faults behave differently', type: 'Read an Academic Passage',
        text: 'An earthquake occurs when the two sides of a fault suddenly slip past one another. The plates that make up the outer shell of the Earth are always moving, but friction often holds their edges in place while the rest continues to move. Stress therefore accumulates until it overcomes the friction, and the stored energy travels outward as waves that shake the ground. Not every part of a fault behaves in this way. Along some sections of the San Andreas Fault in California, the two sides creep steadily past each other, producing many tiny shocks and only occasional moderate ones. In other places, strain can build for hundreds of years before it is released in a great earthquake. A quiet fault, then, is not necessarily a safe one.',
        questions: [
          q('What is the direct cause of an earthquake?', ['A sudden slip on a fault', 'Heavy rain', 'The pull of the Moon', 'Slow creep'], 0, 'Primeira frase.'),
          q('What happens where a fault creeps?', ['Stress is released gradually', 'The plates stop moving', 'Great earthquakes happen every week', 'There is no friction anywhere on Earth'], 0, 'Deslizamento constante, muitos abalos minúsculos.'),
          q('The word "accumulates" is closest in meaning to', ['builds up', 'disappears', 'moves away', 'cools down'], 0, 'accumulate = acumular.'),
          q('What does the author imply in the last sentence?', ['A long silence may hide stored stress', 'Quiet faults never move', 'Creeping faults are the most dangerous', 'Earthquakes can be predicted exactly'], 0, 'Falha silenciosa não é necessariamente segura.')
        ]
      },
      {
        title: 'Email: Safety drill', type: 'Read in Daily Life',
        text: 'Dear students,\nAn earthquake drill will be held on Thursday at 10:30. When the alarm sounds, get under a desk and wait for the second signal before leaving the building. Do not use the elevators. Classes will resume at 11:00.\n— Safety Office',
        questions: [
          q('What should students do first?', ['Leave the building', 'Get under a desk', 'Use the elevator', 'Call the office'], 1, '"get under a desk".'),
          q('When will classes continue?', ['At 10:30', 'At 11:00', 'On Friday', 'After lunch'], 1, '"resume at 11:00".')
        ]
      }
    ],
    listening: [
      {
        title: 'Conversation: Aftershocks', type: 'Listen to a Conversation',
        items: [
          { audio: 'A: I thought that once the big shake was over, the danger was gone. B: Not quite. There are usually aftershocks, smaller quakes near the same fault. A: For how long? B: They become less frequent with time, but there is no exact day when they stop.', q: q('What does the second speaker say about aftershocks?', ['They become less frequent over time', 'They are always stronger than the first quake', 'They stop after one day', 'They happen far from the fault'], 0, '"less frequent with time".') },
          { audio: 'A: So a damaged building is still a risk. B: Exactly. Something already weakened can fail during a smaller shake, so it should be inspected before people go back in.', q: q('What does the second speaker recommend?', ['Inspecting damaged buildings before returning', 'Going back immediately', 'Moving to another country', 'Ignoring small shakes'], 0, '"should be inspected".') }
        ]
      }
    ],
    sentences: [
      s('Why does the ground shake?', 'Ele treme porque as rochas liberam a energia que estava armazenada.', 'It shakes because the rocks release energy that had been stored.', ['It shakes because the rocks release the energy that had been stored.', 'It shakes because the rocks release stored energy.', 'It shakes because the rocks release the stored energy.']),
      s('Did you take part in the drill?', 'Sim, fiquei embaixo da mesa até o segundo sinal.', 'Yes, I stayed under the desk until the second signal.', ['Yes, I stayed under my desk until the second signal.']),
      s('Is a quiet fault safe?', 'Não necessariamente, porque a tensão ainda pode estar se acumulando.', 'Not necessarily, because stress may still be building up.', ['Not necessarily, since stress may still be building up.', 'Not necessarily, because stress might still be building up.']),
      s('What was the lecture about?', 'O professor explicou como as placas se movem.', 'The professor explained how the plates move.', ['The professor explained how plates move.'])
    ],
    writing: {
      type: 'email', minutes: 7,
      prompt: 'You noticed a large crack in your dormitory wall after a small earthquake. Write an email to the housing manager, Ms. Alves. In your email: (1) describe what you saw, (2) explain why you are concerned, (3) request a specific action.',
      model: 'Dear Ms. Alves,\n\nI am writing to report a crack that appeared in the wall of Room 14 after last night\'s tremor. It runs from the window to the floor and is about one meter long.\n\nI am concerned because aftershocks may follow, and a weakened wall could be damaged further. My roommate also noticed that the window no longer closes properly.\n\nCould you please send someone to inspect the room today? If it is not considered safe, we would be grateful for a temporary room elsewhere.\n\nThank you for your attention.\n\nBest regards,\nLucas Ferreira'
    },
    repeat: [
      'The ground began to shake.',
      'Please get under your desk immediately.',
      'Friction holds the edges of the plates.',
      'Stress can build for hundreds of years.',
      'Aftershocks become less frequent as time passes.',
      'Do not use the elevators until the building has been inspected.',
      'When the stress finally overcomes the friction, energy travels through the crust as waves.'
    ],
    interview: [
      'What kinds of natural hazards affect the place where you live?',
      'How prepared do you think you are for an emergency?',
      'Should schools practice safety drills regularly? Why?',
      'Who should pay to make old buildings safer: owners or the government? Explain.'
    ]
  });

  add('C1', {
    id: 'c1-3', title: 'Planetas fora do Sistema Solar',
    source: 'NASA Science, "How We Find and Characterize" (exoplanets) · science.nasa.gov/exoplanets',
    vocab: [
      ['exoplanet', 'exoplaneta', 'The first exoplanet of this kind was found in 1995.'],
      ['infer', 'inferir', 'We can infer the size from the data.'],
      ['detect', 'detectar', 'The instrument can detect tiny changes.'],
      ['dip', 'queda, redução breve', 'There was a dip in sales.'],
      ['wobble', 'oscilação', 'The wobble of the star is very small.'],
      ['wavelength', 'comprimento de onda', 'Each color has a different wavelength.'],
      ['spectrum', 'espectro', 'A prism spreads light into a spectrum.'],
      ['glare', 'brilho ofuscante', 'The glare of the headlights blinded him.'],
      ['survey', 'levantamento, varredura', 'The survey covered most of the sky.'],
      ['bias', 'viés', 'Every method has some bias.']
    ],
    grammar: {
      title: 'Modais de dedução e inversão (revisão)',
      tip: 'Dedução no passado: must have / might have / cannot have + particípio. Inversão após "Little", "Only when", "Never".',
      items: [
        q('The signal repeated exactly; something ___ crossed in front of the star.', ['must have', 'should', 'would', 'must to have'], 0, 'Dedução forte no passado.'),
        q('Little ___ that such planets would be so common.', ['astronomers suspected', 'did astronomers suspect', 'suspected astronomers', 'astronomers did suspect'], 1, 'Inversão após "Little".'),
        q('Only when the dip recurred ___ the result convincing.', ['the team found', 'did the team find', 'found the team', 'the team did find'], 1, 'Inversão após "Only when".'),
        q('The planet ___ be rocky, but the data do not settle the question.', ['must', 'might', 'cannot', 'has to'], 1, 'Cautela → might.')
      ]
    },
    completeWords: {
      title: 'Finding what cannot be seen',
      text: 'Most planets outside our solar system are too faint to be photographed directly. Astronomers there{fore} rely on indi{rect} evidence. One appr{oach} is to moni{tor} the bright{ness} of a star. If a planet pas{ses} in front of it, the li{ght} dims very sli{ghtly}. When this pat{tern} repe{ats} regularly, an orbiting body is a likely expla{nation}.'
    },
    reading: [
      {
        title: 'Planets revealed by shadows', type: 'Read an Academic Passage',
        text: 'Until 1995, no planet had been confirmed around a star resembling the Sun. The first such world, 51 Pegasi b, was unlike anything in our own system: a gas giant about half the size of Jupiter that completes an orbit in only four days. Since planets emit little light of their own, astronomers usually detect them indirectly. In the transit method, a telescope records the brightness of a star and searches for small, periodic dips caused by a planet passing in front of it. The Kepler space telescope applied this technique by watching roughly 150,000 stars in a single patch of sky. The method has an obvious limitation: a transit is visible only if the orbit happens to be aligned with our line of sight. Yet this same geometry offers an opportunity. During a transit, some starlight filters through the atmosphere of the planet, and by spreading that light into a spectrum, researchers can identify particular molecules.',
        questions: [
          q('What was surprising about 51 Pegasi b?', ['It differed greatly from planets in our system', 'It was smaller than the Moon', 'It did not orbit a star', 'It took a year to orbit'], 0, 'Gigante gasoso com órbita de quatro dias.'),
          q('What limitation of the transit method is mentioned?', ['The orbit must be suitably aligned', 'It works only for rocky planets', 'It needs the planet to emit light', 'It cannot be used from space'], 0, '"aligned with our line of sight".'),
          q('The word "periodic" is closest in meaning to', ['recurring at intervals', 'permanent', 'random', 'sudden'], 0, 'periodic = periódico.'),
          q('Why does the author begin a sentence with "Yet"?', ['To show that a constraint also has a benefit', 'To reject the method', 'To change the topic to Jupiter', 'To question the date 1995'], 0, 'A mesma geometria traz uma oportunidade.')
        ]
      }
    ],
    listening: [
      {
        title: 'Talk: What a method misses', type: 'Listen to an Academic Talk',
        items: [
          { audio: 'Before we celebrate the long list of planets, ask which planets our methods are likely to find. A planet close to its star crosses it often, so a survey lasting a few years can catch many transits. One that takes decades to orbit might not cross even once while we are watching.', q: q('What point is the speaker making?', ['Detection methods can shape which planets we find', 'Distant planets do not exist', 'Surveys last too long', 'All planets are close to their stars'], 0, 'Viés de detecção.') },
          { audio: 'So if close planets seem especially common in our catalogue, some of that may reflect the universe, and some of it may simply reflect how we looked.', q: q('What can be inferred from this remark?', ['The catalogue should be interpreted with caution', 'The catalogue is entirely wrong', 'Nothing can be learned from surveys', 'Close planets are imaginary'], 0, 'Parte pode ser efeito do método.') }
        ]
      }
    ],
    sentences: [
      s('How do astronomers find distant planets?', 'Eles frequentemente medem pequenas quedas no brilho de uma estrela.', "They often measure small dips in a star's brightness.", ["They often measure small dips in the brightness of a star.", "They often measure tiny dips in a star's brightness."]),
      s('Can we photograph most of them?', 'Não, porque o brilho ofuscante da estrela as esconde.', 'No, because the glare of the star hides them.', ["No, because the star's glare hides them.", "No, since the glare of the star hides them."]),
      s('Are close planets really more common?', 'Talvez, mas nosso método pode favorecer a detecção deles.', 'Perhaps, but our method may favor their detection.', ['Maybe, but our method may favor their detection.', 'Perhaps, but our method might favor their detection.']),
      s('What can a spectrum reveal?', 'Ele pode revelar quais moléculas existem na atmosfera.', 'It can reveal which molecules are present in the atmosphere.', ['It can reveal which molecules exist in the atmosphere.', 'It can reveal what molecules are in the atmosphere.'])
    ],
    writing: {
      type: 'discussion', minutes: 10,
      prompt: 'Professor: Is public money spent searching for planets around other stars justified when there are urgent problems on Earth? Give a reasoned position.\n\nMarta: Yes. Basic research often brings benefits that nobody expected.\n\nJonas: Possible future benefits do not feed anyone today.\n\nWrite a post of at least 120 words that engages with at least one classmate and adds a new consideration.',
      model: 'I believe the spending is justified, though not chiefly for the reason Marta offers. Unexpected applications do sometimes emerge, but a project that could only be defended by benefits no one can name would be a weak investment. Jonas is right that hungry people cannot wait for them. His objection, however, assumes that the two budgets compete directly, whereas public research is only one item among many, and cancelling a telescope would not automatically move money to food programs. The consideration I would add is educational. Questions about other worlds attract young people to mathematics, engineering and physics, and those skills are later applied to very earthly problems such as monitoring crops or forecasting storms. For that effect to be real, agencies should fund public outreach and open their data, so that students outside wealthy institutions can take part.'
    },
    repeat: [
      'The star dims very slightly.',
      'Most exoplanets cannot be seen directly.',
      'The first of these planets was found in 1995.',
      'Each method favors certain kinds of planets.',
      'Only when the dip recurred did the team announce the result.',
      'By spreading the light into a spectrum, we can identify molecules.',
      'Although the catalogue keeps growing, it may not represent the planets that actually exist.'
    ],
    interview: [
      'What scientific question are you most curious about, and why?',
      'How do you react when evidence is only indirect?',
      'Should scientists share their data openly? Explain your view.',
      'To what extent does the search for other worlds change how we see our own?'
    ]
  });
})();
