/* Segundo pacote, curto, para mostrar que o app serve a outros idiomas: Espanhol → DELE.
   Conteúdo original de demonstração (um nível A2 e um B1). */
(function () {
  const q = (p, o, a, e) => ({ p, o, a, e });
  window.PACKS = window.PACKS || {};
  window.PACKS['es-dele'] = {
    id: 'es-dele',
    name: 'Espanhol · DELE (demonstração)',
    exam: 'DELE',
    speechLang: 'es-ES',
    // Aqui a meta é o nível CEFR: 1=A1, 2=A2, 3=B1, 4=B2, 5=C1, 6=C2
    scale: { min: 1, max: 6, step: 1, default: 3 },
    skills: { vocab: 'Vocabulário', grammar: 'Gramática', reading: 'Leitura', listening: 'Compreensão auditiva', writing: 'Escrita', speaking: 'Fala e pronúncia' },
    levels: [
      {
        id: 'A2', name: 'Básico', band: 'DELE A2', score: 2,
        units: [{
          id: 'es-a2-1', title: 'La ciudad',
          vocab: [
            ['la calle', 'a rua', 'Vivo en una calle tranquila.'],
            ['el barrio', 'o bairro', 'Mi barrio es bonito.'],
            ['la tienda', 'a loja', 'La tienda abre a las diez.'],
            ['cerca', 'perto', 'El banco está cerca.'],
            ['lejos', 'longe', 'La playa está lejos.'],
            ['el billete', 'a passagem, a nota', 'Compré un billete de tren.']
          ],
          grammar: {
            title: 'Ser y estar', tip: 'Ser: identidade e características. Estar: localização e estados.',
            items: [
              q('El museo ___ en el centro.', ['es', 'está', 'son', 'hay'], 1, 'Localização → estar.'),
              q('Mi hermana ___ médica.', ['está', 'es', 'hay', 'estás'], 1, 'Profissão → ser.'),
              q('Hoy ___ muy cansado.', ['soy', 'estoy', 'eres', 'es'], 1, 'Estado → estar.')
            ]
          },
          reading: [{
            title: 'Aviso', type: 'Comprensión de lectura',
            text: 'La biblioteca municipal cerrará el viernes por obras. Los libros se pueden devolver el lunes sin multa.',
            questions: [q('¿Cuándo se pueden devolver los libros sin multa?', ['El viernes', 'El sábado', 'El lunes', 'Nunca'], 2, '"el lunes sin multa".')]
          }],
          listening: [{
            title: 'En la estación', type: 'Comprensión auditiva',
            items: [{ audio: 'A: Perdone, ¿a qué hora sale el tren para Sevilla? B: A las cinco y media, en la vía dos.', q: q('¿A qué hora sale el tren?', ['A las cinco', 'A las cinco y media', 'A las dos', 'A las seis'], 1, '"A las cinco y media".') }]
          }],
          sentences: [{ context: '¿Dónde vives?', answer: 'Vivo en un barrio cerca del centro.' }],
          repeat: ['La tienda está cerca.', '¿Puede repetir, por favor?', 'Quiero un billete de ida y vuelta.'],
          interview: ['¿Cómo es tu barrio?', '¿Qué haces los fines de semana?']
        }]
      },
      {
        id: 'B1', name: 'Intermediário', band: 'DELE B1', score: 3,
        units: [{
          id: 'es-b1-1', title: 'Trabajo y estudios',
          vocab: [
            ['el sueldo', 'o salário', 'El sueldo no es alto.'],
            ['la beca', 'a bolsa de estudos', 'Pedí una beca.'],
            ['conseguir', 'conseguir', 'Quiero conseguir ese puesto.'],
            ['la entrevista', 'a entrevista', 'Tengo una entrevista mañana.'],
            ['sin embargo', 'no entanto', 'Es caro; sin embargo, vale la pena.'],
            ['aunque', 'embora', 'Aunque llueve, salgo.']
          ],
          grammar: {
            title: 'Presente de subjuntivo', tip: 'Depois de desejo, dúvida e emoção com "que": quiero que vengas.',
            items: [
              q('Espero que ___ un buen día.', ['tienes', 'tengas', 'tener', 'tendrás'], 1, 'Desejo → subjuntivo.'),
              q('Es importante que ___ puntual.', ['eres', 'seas', 'ser', 'estás'], 1, 'Impessoal + que → subjuntivo.')
            ]
          },
          writing: {
            type: 'email', minutes: 15,
            prompt: 'Escribe un correo a una amiga para contarle que tienes un trabajo nuevo: (1) dónde es, (2) qué haces, (3) invítala a celebrarlo.',
            model: 'Hola, Marta:\n\n¿Qué tal? Tengo una buena noticia: desde el lunes trabajo en una librería del centro. Atiendo a los clientes y organizo los libros nuevos.\n\n¿Te apetece que cenemos el sábado para celebrarlo?\n\nUn abrazo,\nAna'
          },
          repeat: ['Mañana tengo una entrevista.', 'Aunque es difícil, voy a intentarlo.'],
          interview: ['¿Cuál sería tu trabajo ideal?']
        }]
      }
    ],
    placement: [
      { level: 'A2', ...q('Yo ___ de Brasil.', ['estoy', 'soy', 'es', 'hay'], 1, '') },
      { level: 'A2', ...q('"Lejos" significa', ['perto', 'longe', 'leve', 'lento'], 1, '') },
      { level: 'A2', ...q('Ayer ___ al cine.', ['voy', 'fui', 'iré', 'vaya'], 1, '') },
      { level: 'B1', ...q('Quiero que ___ conmigo.', ['vienes', 'vengas', 'venir', 'vendrás'], 1, '') },
      { level: 'B1', ...q('"Sin embargo" é', ['portanto', 'no entanto', 'além disso', 'porque'], 1, '') },
      { level: 'B1', ...q('Si tuviera dinero, ___ más.', ['viajo', 'viajaría', 'viajaré', 'viaje'], 1, '') }
    ]
  };
})();
