// Planning del viaje (viernes 4 a domingo 6 de diciembre de 2026). El servidor lo copia una vez por versión;
// después se edita desde la app. `place` es el id de un sitio del grupo o 'casa'.
// Versión 2: el planning revisado con horarios de invierno (anochece a las 16:42) y agrupado por zonas.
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
  { id: 'teatro-romano', cat: 'ver', name: 'Teatro Romano y Odeón', addr: 'Via Vittorio Emanuele II 266, Catania', note: 'Abre todos los días de 9:00 a 19:00 (última entrada 18:30). Gratis el primer domingo de mes.', lat: 37.50247, lng: 15.08379 },
];

// [día, hora, fin, tipo, título, sitio, nota]
const ROWS = [
  // Viernes 4: Siracusa entera y noche en Catania
  ['04', '09:00', '10:00', 'vuelo', 'Llegada y recogida del coche', 'aeropuerto', 'Preguntad por cadenas para el Etna. Las maletas van en el maletero, fuera de la vista.'],
  ['04', '10:00', '11:00', 'coche', 'Del aeropuerto a Siracusa', 'neapolis', 'Unos 55 min, directos al parque de Neapolis.'],
  ['04', '11:00', '12:20', 'ver', 'Parque arqueológico de Neapolis', 'neapolis', 'Teatro griego, Oreja de Dionisio y anfiteatro romano. La taquilla cierra a las 15:30.'],
  ['04', '12:20', '12:45', 'coche', 'A Ortigia y aparcar', 'templo-apolo', 'Aparcamiento Talete o Molo Sant\'Antonio. ' + ZTL + ' Ortigia se recorre a pie de norte a sur.'],
  ['04', '12:45', '13:05', 'ver', 'Templo de Apolo', 'templo-apolo', ''],
  ['04', '13:05', '13:45', 'comer', 'Comer en el mercado de Ortigia', 'mercato-ortigia', 'Recoge a mediodía; horario de invierno sin confirmar. Si está cerrado, comed por la zona.'],
  ['04', '13:45', '14:00', 'ver', 'Piazza Archimede y Fuente de Diana', 'piazza-archimede', ''],
  ['04', '14:00', '14:45', 'ver', 'Piazza del Duomo y Catedral', 'ortigia', 'Una de las plazas más bonitas de Sicilia. Horario de la catedral sin confirmar.'],
  ['04', '14:45', '15:05', 'ver', 'Fuente Aretusa', 'fonte-aretusa', ''],
  ['04', '15:05', '15:50', 'ver', 'Castello Maniace', 'castello-maniace', 'Horario de invierno sin confirmar. Si está cerrado, se ve por fuera y se pasea la punta.'],
  ['04', '16:15', '16:45', 'ver', 'Puesta de sol en el paseo de poniente', 'lungomare-ortigia', 'Lungomare Alfeo. El sol se pone a las 16:43.'],
  ['04', '17:15', '18:15', 'coche', 'Vuelta a Catania y entrada al alojamiento', 'casa', 'Unos 55 min. Avisad antes al anfitrión de la hora de llegada para las llaves.'],
  ['04', '18:30', '19:00', 'ver', 'Catedral y Piazza del Duomo', 'duomo', 'La catedral abre hasta las 19:00.'],
  ['04', '19:00', '20:00', 'ver', 'Via Etnea y Via Crociferi iluminada', 'crociferi', ''],
  ['04', '20:00', '21:00', 'ver', 'Monasterio de los Benedictinos, visita nocturna', 'benedettini', 'Visita especial «Il piano segreto» a las 20:00, 20:30, 21:30 y 22:00. Con reserva en monasterodeibenedettini.it.'],
  ['04', '21:15', '22:30', 'comer', 'Cena en Catania', '', ''],
  ['04', '22:30', '', 'noche', 'Salir por Via Gemmellaro y Piazza Scammacca', 'gemmellaro', ''],

  // Sábado 5: Etna a primera hora y Taormina antes de que cierre el teatro
  ['05', '07:00', '07:30', 'ver', 'La Pescheria y desayuno', 'pescheria', 'El mercado solo abre por la mañana de lunes a sábado: hoy es el único día. Granita con brioche.'],
  ['05', '07:40', '08:40', 'coche', 'Subida al Etna', 'etna', 'Catania a Rifugio Sapienza, 1 h aprox. Mirad antes la webcam y el tiempo.'],
  ['05', '08:45', '11:15', 'ver', 'Etna: subida a 3.000 m', 'etna', 'Teleférico, oruga de nieve y guía: 2 h 30. Abre a las 8:30; la última salida del tour es a las 15:15. Llevad los billetes, abrigo y buen calzado.'],
  ['05', '11:15', '11:45', 'ver', 'Cráteres Silvestri', 'etna', 'Gratis, junto al aparcamiento.'],
  ['05', '12:00', '13:30', 'coche', 'Del Etna a Taormina', 'taormina', 'Aparcamiento Lumbi o Porta Catania. ' + ZTL + ' Comed algo rápido.'],
  ['05', '14:00', '15:00', 'ver', 'Teatro Griego de Taormina', 'taormina', 'En invierno cierra a las 16:00: es lo primero.'],
  ['05', '15:00', '15:20', 'ver', 'Mirador sobre Isola Bella', 'mirador-isola-bella', 'La isla está cerrada por obras; se ve desde arriba.'],
  ['05', '15:20', '15:45', 'ver', 'Villa Comunale', 'villa-comunale', 'Jardines con vistas al mar.'],
  ['05', '15:45', '16:20', 'ver', 'Corso Umberto', 'corso-umberto', ''],
  ['05', '16:20', '16:50', 'ver', 'Atardecer en Piazza IX Aprile', 'piazza-ix-aprile', 'El sol se pone a las 16:41.'],
  ['05', '16:50', '17:05', 'ver', 'Duomo de Taormina', 'duomo-taormina', ''],
  ['05', '17:15', '18:15', 'ver', 'Castelmola', 'castelmola', 'El pueblo de encima de Taormina, a 15 min. Vistas y vino de almendra.'],
  ['05', '18:15', '19:15', 'coche', 'Vuelta a Catania', 'casa', ''],
  ['05', '21:00', '22:30', 'comer', 'Cena en Catania', '', ''],
  ['05', '23:00', '', 'noche', 'Noche grande', 'santa-filomena', 'Via Santa Filomena, Via Gemmellaro o Mercati Generali.'],

  // Domingo 6: costa de los Cíclopes al amanecer y Catania de día
  ['06', '07:15', '07:40', 'coche', 'Salida con las maletas hacia Aci Trezza', 'aci-trezza', 'Dejad el alojamiento antes de salir: ya no volvéis.'],
  ['06', '07:40', '08:25', 'ver', 'Aci Trezza: los Faraglioni al amanecer', 'aci-trezza', 'El sol sale por el mar a las 7:00.'],
  ['06', '08:30', '09:15', 'ver', 'Aci Castello', 'aci-castello', 'Castillo normando sobre la lava. Horario del interior sin confirmar.'],
  ['06', '09:15', '09:40', 'coche', 'Vuelta a Catania', 'teatro-romano', ''],
  ['06', '09:40', '10:15', 'ver', 'Teatro Romano y Odeón', 'teatro-romano', 'Gratis por ser primer domingo de mes.'],
  ['06', '10:15', '10:30', 'ver', 'Via Crociferi', 'crociferi', ''],
  ['06', '10:30', '11:10', 'ver', 'Piazza del Duomo de día', 'duomo', 'Fuente del Elefante y última granita.'],
  ['06', '11:10', '11:40', 'coche', 'Al aeropuerto', 'aeropuerto', 'Repostad antes de devolver el coche.'],
  ['06', '11:40', '12:10', 'coche', 'Devolver el coche', 'aeropuerto', ''],
  ['06', '14:00', '', 'vuelo', 'Vuelo de regreso', 'aeropuerto', 'Comprobad la hora exacta en la tarjeta de embarque.'],
];

export const PLAN = ROWS.map(([day, time, end, kind, title, place, note], i) => ({ id: 'b' + String(i + 1).padStart(2, '0'), day, time, end, kind, title, place, note }));
