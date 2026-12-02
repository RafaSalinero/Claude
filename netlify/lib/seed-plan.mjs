// Planning del viaje (viernes 4 a domingo 6 de diciembre de 2026). El servidor lo copia una vez por versión;
// después se edita desde la app. `place` es el id de un sitio del grupo o 'casa'.
// Versión 2: el planning revisado con horarios de invierno (anochece a las 16:42), agrupado por zonas y a tope:
// Noto, Zafferana Etnea y Acireale añadidos, y el domingo desde el amanecer.
// Al subir PLAN_VERSION se sustituyen las paradas de la versión anterior que nadie haya editado ni marcado.
export const PLAN_VERSION = 2;

const ZTL = 'Aparcad fuera de la ZTL (zona de tráfico limitado).';

export const PLAN_PLACES = [
  { id: 'templo-apolo', cat: 'ruta', name: 'Siracusa: Templo de Apolo', addr: 'Largo XXV Luglio, Siracusa', note: 'Restos de uno de los templos dóricos más antiguos de Sicilia, a la entrada de Ortigia.', lat: 37.06403, lng: 15.29302 },
  { id: 'mercato-ortigia', cat: 'ruta', name: 'Siracusa: mercado de Ortigia', addr: 'Via Emanuele De Benedictis, Siracusa', note: 'Mercado callejero junto al Templo de Apolo. Solo por la mañana, de lunes a sábado.', lat: 37.06498, lng: 15.29347 },
  { id: 'piazza-archimede', cat: 'ruta', name: 'Siracusa: Piazza Archimede y Fuente de Diana', addr: 'Piazza Archimede, Siracusa', note: '', lat: 37.06127, lng: 15.29387 },
  { id: 'fonte-aretusa', cat: 'ruta', name: 'Siracusa: Fuente Aretusa', addr: 'Largo Aretusa, Siracusa', note: 'Fuente natural junto al mar, famosa por sus papiros.', lat: 37.05727, lng: 15.29291 },
  { id: 'castello-maniace', cat: 'ruta', name: 'Siracusa: Castello Maniace', addr: 'Via Castello Maniace, Siracusa', note: 'Fortaleza en la punta de Ortigia.', lat: 37.05342, lng: 15.29564 },
  { id: 'lungomare-ortigia', cat: 'ruta', name: 'Siracusa: paseo marítimo de Ortigia', addr: 'Lungomare Alfeo, Siracusa', note: 'Mira al oeste: el mejor sitio para la puesta de sol.', lat: 37.0590, lng: 15.2919 },
  { id: 'corso-umberto', cat: 'ruta', name: 'Taormina: Corso Umberto', addr: 'Corso Umberto, Taormina', note: 'La calle principal, con tiendas y restaurantes.', lat: 37.8520, lng: 15.2866 },
  { id: 'piazza-ix-aprile', cat: 'ruta', name: 'Taormina: Piazza IX Aprile', addr: 'Piazza IX Aprile, Taormina', note: 'Mirador sobre el mar y el Etna.', lat: 37.85159, lng: 15.28579 },
  { id: 'villa-comunale', cat: 'ruta', name: 'Taormina: Villa Comunale', addr: 'Via Bagnoli Croci, Taormina', note: 'Jardines con vistas al mar.', lat: 37.85095, lng: 15.28999 },
  { id: 'duomo-taormina', cat: 'ruta', name: 'Taormina: Duomo', addr: 'Piazza Duomo, Taormina', note: '', lat: 37.85102, lng: 15.28301 },
  { id: 'mirador-isola-bella', cat: 'ruta', name: 'Taormina: mirador sobre Isola Bella', addr: 'Via Luigi Pirandello, Taormina', note: 'Vista de la bahía desde arriba.', lat: 37.85291, lng: 15.29428 },
  { id: 'zafferana', cat: 'ruta', name: 'Zafferana Etnea', addr: 'Piazza Umberto I, Zafferana Etnea', note: 'Pueblo en la ladera del Etna, famoso por la miel y la pizza siciliana frita. De paso entre el volcán y Taormina.', lat: 37.6925, lng: 15.1056 },
  { id: 'via-plebiscito', cat: 'comer', name: 'Via Plebiscito (carne a la brasa)', addr: 'Via Plebiscito, Catania', note: 'Brasas en la calle: lo más típico de Catania. Carne de caballo, albóndigas y cebolletas con panceta.', lat: 37.49855, lng: 15.08044 },
  { id: 'badia-santagata', cat: 'ver', name: 'Badia di Sant\'Agata (terrazas)', addr: 'Via Vittorio Emanuele II 182, Catania', note: 'Iglesia barroca frente a la catedral. Se sube a las terrazas y a la cúpula: vistas de la ciudad y del Etna. Horario sin confirmar.', lat: 37.50285, lng: 15.08755 },
  { id: 'teatro-romano', cat: 'ver', name: 'Teatro Romano y Odeón', addr: 'Via Vittorio Emanuele II 266, Catania', note: 'Abre todos los días de 9:00 a 19:00 (última entrada 18:30). Gratis el primer domingo de mes.', lat: 37.50247, lng: 15.08379 },
];

// [día, hora, fin, tipo, título, sitio, nota]
const ROWS = [
  // Viernes 4: Noto y Siracusa entera; tarde y noche en Catania
  ['04', '09:00', '10:00', 'vuelo', 'Llegada y recogida del coche', 'aeropuerto', 'Preguntad por cadenas para el Etna. Las maletas van en el maletero, fuera de la vista.'],
  ['04', '10:00', '11:15', 'coche', 'Del aeropuerto a Noto', 'noto', 'Unos 70 min por autopista.'],
  ['04', '11:15', '12:25', 'ver', 'Noto, la capital del barroco', 'noto', 'Porta Reale, Corso Vittorio Emanuele, Catedral, Palazzo Ducezio y los balcones de Via Nicolaci. Comed algo rápido aquí: arancino y cannolo.'],
  ['04', '12:25', '13:05', 'coche', 'De Noto a Siracusa', 'neapolis', 'Unos 35 min, directos al parque de Neapolis.'],
  ['04', '13:05', '14:15', 'ver', 'Parque arqueológico de Neapolis', 'neapolis', 'Teatro griego, Oreja de Dionisio y anfiteatro romano. La taquilla cierra a las 15:30.'],
  ['04', '14:15', '14:35', 'coche', 'A Ortigia y aparcar', 'templo-apolo', 'Aparcamiento Talete o Molo Sant\'Antonio. ' + ZTL + ' Ortigia se recorre a pie de norte a sur.'],
  ['04', '14:35', '14:50', 'ver', 'Templo de Apolo', 'templo-apolo', ''],
  ['04', '14:50', '15:00', 'ver', 'Piazza Archimede y Fuente de Diana', 'piazza-archimede', ''],
  ['04', '15:00', '15:40', 'ver', 'Piazza del Duomo y Catedral', 'ortigia', 'Una de las plazas más bonitas de Sicilia. Horario de la catedral sin confirmar.'],
  ['04', '15:40', '15:55', 'ver', 'Fuente Aretusa', 'fonte-aretusa', ''],
  ['04', '15:55', '16:15', 'ver', 'Castello Maniace', 'castello-maniace', 'Por fuera, y la punta de Ortigia.'],
  ['04', '16:15', '16:45', 'ver', 'Puesta de sol en el paseo de poniente', 'lungomare-ortigia', 'Lungomare Alfeo. El sol se pone a las 16:43.'],
  ['04', '17:00', '18:05', 'coche', 'Vuelta a Catania', 'casa', 'Unos 55 min.'],
  ['04', '18:10', '18:35', 'otro', 'Dejar las maletas en el alojamiento', 'casa', 'Avisad antes al anfitrión de la hora de llegada para las llaves.'],
  ['04', '18:40', '19:00', 'ver', 'Catedral y Piazza del Duomo', 'duomo', 'La catedral abre hasta las 19:00.'],
  ['04', '19:00', '19:45', 'ver', 'Via Etnea, Anfiteatro Romano y arancino en Savia', 'savia', 'Piazza Università, el anfiteatro de Piazza Stesicoro (se ve desde la calle) y arancino en Savia, Via Etnea 302.'],
  ['04', '19:45', '20:20', 'ver', 'Via Crociferi iluminada', 'crociferi', 'La calle barroca de las iglesias.'],
  ['04', '20:30', '21:30', 'ver', 'Monasterio de los Benedictinos, visita nocturna', 'benedettini', 'Visita especial «Il piano segreto» a las 20:00, 20:30, 21:30 y 22:00. Con reserva en monasterodeibenedettini.it.'],
  ['04', '21:40', '22:45', 'comer', 'Cena: carne a la brasa en Via Plebiscito', 'via-plebiscito', 'A 10 min a pie del monasterio. Brasas en la calle: lo más típico de Catania.'],
  ['04', '23:00', '', 'noche', 'Salir por Via Gemmellaro y Piazza Scammacca', 'gemmellaro', 'Bares: Via Gemmellaro, Piazza Scammacca y Via Santa Filomena. Fiestas del viernes: Tempio Rosso (techno) en Industrie; concierto en Zō. Las fiestas universitarias se anuncian en Instagram pocos días antes.'],

  // Sábado 5: Etna a primera hora, Taormina antes de que cierre el teatro y dos pueblos más
  ['05', '07:00', '07:30', 'ver', 'La Pescheria y desayuno', 'pescheria', 'El mercado solo abre por la mañana de lunes a sábado: hoy es el único día. Granita con brioche.'],
  ['05', '07:40', '08:40', 'coche', 'Subida al Etna', 'etna', 'Catania a Rifugio Sapienza, 1 h aprox. Mirad antes la webcam y el tiempo.'],
  ['05', '08:45', '11:15', 'ver', 'Etna: subida a 3.000 m', 'etna', 'Teleférico, oruga de nieve y guía: 2 h 30. Abre a las 8:30; la última salida del tour es a las 15:15. Llevad los billetes, abrigo y buen calzado.'],
  ['05', '11:15', '11:45', 'ver', 'Cráteres Silvestri', 'etna', 'Gratis, junto al aparcamiento.'],
  ['05', '11:50', '12:20', 'coche', 'Bajada a Zafferana Etnea', 'zafferana', 'Unos 30 min de curvas entre coladas de lava.'],
  ['05', '12:20', '12:55', 'comer', 'Zafferana Etnea: comida rápida', 'zafferana', 'Pueblo de la miel en la ladera del volcán. Probad la pizza siciliana frita.'],
  ['05', '12:55', '13:50', 'coche', 'De Zafferana a Taormina', 'taormina', 'Unos 30 min. Aparcamiento Lumbi o Porta Catania. ' + ZTL],
  ['05', '14:00', '15:00', 'ver', 'Teatro Griego de Taormina', 'taormina', 'En invierno cierra a las 16:00: es lo primero.'],
  ['05', '15:00', '15:20', 'ver', 'Mirador sobre Isola Bella', 'mirador-isola-bella', 'La isla está cerrada por obras; se ve desde arriba.'],
  ['05', '15:20', '15:45', 'ver', 'Villa Comunale', 'villa-comunale', 'Jardines con vistas al mar.'],
  ['05', '15:45', '16:20', 'ver', 'Corso Umberto', 'corso-umberto', ''],
  ['05', '16:20', '16:50', 'ver', 'Atardecer en Piazza IX Aprile', 'piazza-ix-aprile', 'El sol se pone a las 16:41.'],
  ['05', '16:50', '17:05', 'ver', 'Duomo de Taormina', 'duomo-taormina', ''],
  ['05', '17:15', '18:00', 'ver', 'Castelmola', 'castelmola', 'El pueblo de encima de Taormina, a 15 min. Vistas de noche y vino de almendra.'],
  ['05', '18:00', '18:50', 'coche', 'De Castelmola a Acireale', 'acireale', 'Unos 45 min, de camino a Catania.'],
  ['05', '18:50', '19:35', 'ver', 'Acireale de noche', 'acireale', 'Piazza Duomo, la Catedral y la basílica de San Sebastiano iluminadas: barroco puro. Granita o pasta de almendra.'],
  ['05', '19:35', '20:05', 'coche', 'Vuelta a Catania', 'casa', 'Unos 25 min.'],
  ['05', '21:00', '22:30', 'comer', 'Cena en Catania', '', ''],
  ['05', '23:00', '', 'noche', 'Noche grande', 'santa-filomena', 'Latte+ (urbano, público joven) en Casale dell\'Arte; District en Industrie; Rock Revolution en Nü Land (22:30, 10 € con reserva); Cozy Room, electrónica, en Mercati Generali (22:30).'],

  // Domingo 6: amanecer en la costa de los Cíclopes y Catania entera a pie
  ['06', '06:30', '06:50', 'coche', 'Salida con las maletas hacia Aci Trezza', 'aci-trezza', 'Dejad el alojamiento antes de salir: ya no volvéis.'],
  ['06', '06:50', '07:40', 'ver', 'Aci Trezza: amanecer en los Faraglioni', 'aci-trezza', 'El sol sale por el mar a las 7:00, detrás de las rocas.'],
  ['06', '07:45', '08:20', 'ver', 'Aci Castello', 'aci-castello', 'Castillo normando sobre la lava y paseo por las rocas. A esta hora se ve por fuera.'],
  ['06', '08:20', '08:45', 'coche', 'Vuelta a Catania y aparcar', 'duomo', 'Aparcad cerca del Duomo (aparcamiento Borsellino, junto al puerto): el recorrido a pie acaba allí.'],
  ['06', '08:45', '09:20', 'comer', 'Via Etnea, Villa Bellini y desayuno en Savia', 'villa-bellini', 'Subid por Via Etnea hasta el parque. Desayuno enfrente, en Savia: granita con brioche.'],
  ['06', '09:20', '09:35', 'ver', 'Via Crociferi de día', 'crociferi', ''],
  ['06', '09:35', '09:55', 'ver', 'San Nicolò l\'Arena y los Benedictinos', 'benedettini', 'La iglesia más grande de Sicilia, junto al monasterio. Horario sin confirmar.'],
  ['06', '10:00', '10:35', 'ver', 'Teatro Romano y Odeón', 'teatro-romano', 'Abre a las 9:00. Gratis por ser primer domingo de mes.'],
  ['06', '10:40', '11:10', 'ver', 'Piazza del Duomo y terrazas de la Badia di Sant\'Agata', 'badia-santagata', 'Fuente del Elefante de día y subida a las terrazas: vistas de la ciudad y del Etna. Horario sin confirmar.'],
  ['06', '11:10', '11:30', 'ver', 'Castello Ursino', 'ursino', 'Por fuera, a 8 min a pie del Duomo.'],
  ['06', '11:40', '12:10', 'coche', 'Al aeropuerto', 'aeropuerto', 'Repostad antes de devolver el coche.'],
  ['06', '12:10', '12:30', 'coche', 'Devolver el coche', 'aeropuerto', ''],
  ['06', '14:00', '', 'vuelo', 'Vuelo de regreso', 'aeropuerto', 'Comprobad la hora exacta en la tarjeta de embarque.'],
];

export const PLAN = ROWS.map(([day, time, end, kind, title, place, note], i) => ({ id: 'b' + String(i + 1).padStart(2, '0'), day, time, end, kind, title, place, note }));
