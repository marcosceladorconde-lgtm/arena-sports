const data = {
  motogp: { name:'MotoGP', kicker:'Especial MotoGP', title:'MotoGP', accent:'pretemporada', source:'https://www.motogp.com/es', sourceName:'MotoGP.com', theme:'race-card', hero:'Nueva era, nuevo reto', lead:'El paddock ya trabaja en la próxima temporada con tests, presentaciones y una nueva generación de motos.', intro:'La sección de MotoGP se centra ahora en la pretemporada: noticias del paddock, clasificación final por puntos y seguimiento separado de MotoGP, Moto2 y Moto3.', facts:[['Situación','Pretemporada'],['Novedad','Nueva era de 850 cc'],['Seguimiento','MotoGP · Moto2 · Moto3'],['Apartados','Noticias · clasificación · pilotos']], sections:[['Noticias del paddock','Los primeros tests y las presentaciones de los equipos marcan la actualidad mientras los pilotos se adaptan a los cambios técnicos y de estructura.'],['Pretemporada','El test de Valencia y las próximas pruebas sirven para comparar motos, evaluar nuevas incorporaciones y preparar la parrilla de la siguiente campaña.'],['Clasificación final','La tabla conserva los puntos de la temporada terminada y permite consultar la parte alta del campeonato en cada categoría.']]},
  'primera-rfef': { name:'Primera RFEF', kicker:'Fútbol español', title:'Primera RFEF', accent:'la batalla de bronce', source:'https://rfef.es/es/competiciones/primera-federacion', sourceName:'RFEF · Primera Federación', theme:'football-dashboard', hero:'Jornada 15', lead:'La competición combina la lucha por el ascenso con una jornada llena de horarios, actas y seguimiento oficial.', intro:'La página de la RFEF reúne las noticias de la categoría, los horarios de televisión y el acceso a actas, clasificaciones y calendario. Arena Sports puede convertir esa información en una lectura más cómoda por jornada y por grupo.', facts:[['Competición','Primera Federación'],['Temporada','2026/27'],['Datos útiles','Actas · clasificación · calendario'],['Seguimiento','Noticias y horarios oficiales']], sections:[['Qué debe encontrar el aficionado','Resultados de la jornada, próximos partidos, clasificación de cada grupo, diferencia de goles, puestos de ascenso directo, playoff y descenso.'],['Actualidad de la jornada','La RFEF publica horarios, contenidos audiovisuales y noticias de los clubes. Aquí añadiremos una noticia resumida con contexto, protagonistas y consecuencias en la tabla.'],['Radar de ascenso','El panel debe destacar los equipos que ocupan las plazas de ascenso, los que entran en playoff y los partidos que pueden cambiar la zona alta.']]},
  'segunda-rfef': { name:'Segunda RFEF', kicker:'Fútbol español', title:'Segunda RFEF', accent:'cada punto cuenta', source:'https://rfef.es/es/competiciones/segunda-federacion', sourceName:'RFEF · Segunda Federación', theme:'football-dashboard second-rfef', hero:'Jornada 13', lead:'Cinco grupos, muchos objetivos y una clasificación que cambia cada fin de semana.', intro:'La fuente oficial de la RFEF centraliza los horarios, las actas, los resultados y las noticias de la Segunda Federación. La página de Arena Sports los organizará por grupo para que se pueda consultar todo sin saltar entre documentos.', facts:[['Competición','Segunda Federación'],['Temporada','2026/27'],['Estructura','Cinco grupos'],['Datos útiles','Horarios · actas · clasificación']], sections:[['Líderes y candidatos','La información oficial destaca a los equipos que lideran los grupos y a los clubes que se acercan a las plazas de ascenso. El resumen de cada jornada explicará qué cambia en la tabla.'],['Partidos destacados','La jornada incluye encuentros decisivos por el ascenso, el playoff y la permanencia. El bloque de partidos mostrará fecha, hora, estadio y resultado cuando el acta esté cerrada.'],['Información de clubes','Noticias, designaciones arbitrales, sanciones y comunicados se agruparán por grupo para que el seguimiento sea más claro.']]},
  acb: { name:'Baloncesto ACB', kicker:'Liga Endesa', title:'Baloncesto ACB', accent:'más que una liga', source:'https://acb.com/es/liga', sourceName:'acb.com · Liga Endesa', theme:'acb-dashboard', hero:'Jornada 9', lead:'El Real Madrid llega invicto a una nueva jornada después de una Jornada 8 con muchos resultados relevantes.', intro:'La ACB ofrece una estructura especialmente útil para la web: noticias, partidos, clasificación, calendario, equipos y estadísticas. En vez de mostrar puntos sueltos, aquí el dato principal será el balance de victorias y derrotas.', facts:[['Balance destacado','Real Madrid: 8-0'],['Última jornada','Jornada 8'],['Próxima jornada','21 y 22 de noviembre'],['Apartados','Partidos · clasificación · estadísticas']], sections:[['Resultados recientes','En la Jornada 8, Real Madrid ganó en la pista de Baskonia por 98-84. Barça superó a Monbus Obradoiro por 108-83, Unicaja venció a FIATC Girona por 82-70 y Valencia Basket ganó a Leyma Coruña por 111-97.'],['Clasificación por balance','La tabla se presentará con victorias-derrotas, porcentaje de triunfos, diferencia de puntos y racha reciente. Este formato es más útil que enseñar únicamente la puntuación acumulada.'],['Próximos partidos','La Jornada 9 arranca el 21 de noviembre con partidos como Recoletas Salud San Pablo Burgos–Unicaja, Kids&Us Manresa–MoraBanc Andorra y UCAM Murcia–Casademont Zaragoza.']]},
  ciclismo: { name:'Ciclismo', kicker:'Especial ciclismo', title:'Ciclismo', accent:'kilómetro a kilómetro', source:'https://www.esciclismo.com/', sourceName:'eCiclismo.com', theme:'cycling', hero:'Actualidad del pelotón', lead:'Noticias de carretera, montaña, clásicas, ciclismo femenino y grandes vueltas.', intro:'eCiclismo organiza la actualidad por disciplinas y competiciones. La sección de Arena Sports tendrá un resumen diario, páginas para Giro, Tour y Vuelta, y bloques específicos para carretera, MTB, gravel, ciclocross y ciclismo femenino.', facts:[['Últimas noticias','Mercado, equipos y carreras'],['Grandes vueltas','Giro · Tour · Vuelta'],['Disciplinas','Carretera · MTB · gravel · pista'],['Secciones','Resultados · calendario · análisis']], sections:[['Noticias que marcan la actualidad','La portada de eCiclismo recoge noticias de corredores, equipos y pruebas internacionales. Entre las informaciones destacadas aparecen la actualidad de la Durango Titan Desert México, movimientos en equipos y el calendario de las próximas grandes vueltas.'],['Calendario de competiciones','El usuario podrá filtrar por Giro de Italia, Tour de Francia, Vuelta a España, Mundial, clásicas, ciclocross y pruebas de montaña. Cada carrera tendrá etapas, perfiles, favoritos y resultados.'],['Clasificaciones y análisis','Además de la general, la sección mostrará montaña, puntos, jóvenes y equipos cuando la competición lo permita, acompañadas de una explicación breve de cómo cambia la carrera.']]},
  tenis: { name:'Tenis', kicker:'Especial ATP Tour', title:'Tenis', accent:'punto a punto', source:'https://www.atptour.com/es/rankings/singles', sourceName:'ATP Tour', theme:'tennis', hero:'Ranking, torneos y cuadros', lead:'Toda la actualidad del tenis explicada de forma sencilla: quién manda, qué torneo se juega y cómo avanza el cuadro.', intro:'La sección reúne el Top 5 del ranking ATP, el torneo destacado, los próximos eventos y un cuadro sencillo para seguir los enfrentamientos más importantes.', facts:[['Número 1','Jannik Sinner'],['Torneo destacado','Nitto ATP Finals'],['Superficie','Pista dura indoor'],['Qué ver','Ranking · cuadro · próximos torneos']], sections:[['Cómo funciona el ranking','Los puntos ATP se acumulan durante la temporada y determinan la posición de cada jugador. Por eso el Top 5 permite saber quién está teniendo el mejor año.'],['Cómo leer un cuadro','Cada cruce indica quién juega contra quién y el ganador avanza a la siguiente ronda. En las ATP Finals, los jugadores empiezan divididos en grupos antes de las semifinales.'],['Próximos torneos','Tras el cierre de la temporada llegan los eventos de transición y la preparación para el nuevo curso, incluido el calendario de enero.']]},
  formula1: { name:'Fórmula 1', kicker:'Especial F1', title:'Fórmula 1', accent:'pretemporada', source:'https://www.formula1.com/', sourceName:'Formula1.com', theme:'f1', hero:'Nueva temporada, nuevo desafío', lead:'La temporada 2026 ya tiene campeón y el paddock empieza a preparar el siguiente curso.', intro:'La sección de Fórmula 1 se centra en la clasificación final por puntos, las noticias de actualidad y la pretemporada: presentaciones, tests, cambios de pilotos y novedades técnicas.', facts:[['Situación','Pretemporada'],['Campeón 2026','Kimi Antonelli'],['Equipo campeón','Mercedes'],['Apartados','Noticias · pilotos · equipos']], sections:[['Campeonato 2026','Kimi Antonelli y Mercedes cierran la temporada como campeones del mundo. La tabla conserva los puntos finales y permite consultar la pelea por las posiciones de honor.'],['Pretemporada','La actualidad se concentra en las presentaciones de los monoplazas, los tests y la preparación técnica para la próxima campaña.'],['Noticias del paddock','La web reunirá cambios de alineación, novedades reglamentarias, evolución de los equipos y las primeras sensaciones de los pilotos.']]}
};

data.futsal = { name:'Fútbol Sala', kicker:'Especial Futsal RFEF', title:'Fútbol Sala', accent:'ritmo y gol', source:'https://rfef.es/es/competiciones/primera-division-fs', sourceName:'RFEF · Fútbol Sala', theme:'futsal', hero:'Liga Prime Futsal', lead:'Primera División y Copa del Rey reunidas en una sola sección.', intro:'La RFEF organiza el fútbol sala masculino con información de equipos, actas, clasificaciones, calendario y noticias. Arena Sports reunirá la Liga Prime Futsal y la Copa del Rey.', facts:[['Liga','Primera División FS'],['Equipos','16 clubes'],['Última noticia','Jornada y mercado de protagonistas'],['Competición','Liga Prime Futsal · Copa del Rey']], sections:[['Liga Prime Futsal','La competición reúne a clubes como Barça, ElPozo Murcia Costa Cálida, Inter FS, Jaén FS, Jimbee Cartagena, Palma Futsal y Peñíscola FS. El seguimiento incluirá partidos, clasificación, actas y goleadores.'],['Copa del Rey','La Copa del Rey tendrá un espacio propio para eliminatorias, resultados, sorteos y resúmenes.']]};

const tables = {
  motogp: { title:'Clasificación final · MotoGP · puntos', rows:[['01','M. Márquez','Ducati Lenovo','459 PTS'],['02','M. Bezzecchi','Aprilia Racing','419 PTS'],['03','J. Martín','Aprilia Racing','416 PTS'],['04','P. Acosta','Red Bull KTM','334 PTS'],['05','Ai Ogura','Trackhouse Aprilia','325 PTS']] },
  'primera-rfef': { title:'Clasificación · Grupo 1 · SofaScore', rows:[['01','CD Lugo','12 PJ · 28 PTS','+8'],['02','UD Logroñés','12 PJ · 24 PTS','+8'],['03','Pontevedra','12 PJ · 21 PTS','+3'],['04','Mirandés','12 PJ · 21 PTS','+3'],['05','Mérida','12 PJ · 19 PTS','+6'],['06','Real Avilés','12 PJ · 18 PTS','+8'],['07','CP Cacereño','12 PJ · 18 PTS','+1'],['08','Racing de Ferrol','12 PJ · 18 PTS','+1'],['09','Extremadura','12 PJ · 16 PTS','+5'],['10','Bilbao Athletic','12 PJ · 16 PTS','+2'],['11','Real Unión','12 PJ · 16 PTS','+1'],['12','Barakaldo','12 PJ · 15 PTS','0'],['13','Coria','12 PJ · 15 PTS','-1'],['14','Ponferradina','12 PJ · 15 PTS','-1'],['15','Cultural Leonesa','12 PJ · 13 PTS','-1'],['16','Zamora','12 PJ · 13 PTS','-2'],['17','Unionistas','12 PJ · 13 PTS','-7'],['18','Fabril','12 PJ · 12 PTS','-7'],['19','Arenas Club','12 PJ · 12 PTS','-13'],['20','UD Ourense','12 PJ · 8 PTS','-14']] },
  'segunda-rfef': { title:'Clasificación · Grupo 1 · RFEF / SofaScore', rows:[['01','Sestao River','14 PJ · 33 PTS','+13'],['02','Alavés B','14 PJ · 26 PTS','+10'],['03','Eibar B','14 PJ · 26 PTS','+11'],['04','Real Oviedo Vetusta','14 PJ · 24 PTS','-1'],['05','Compostela','14 PJ · 22 PTS','+5'],['06','Bergantiños','14 PJ · 20 PTS','+5'],['07','Portugalete','14 PJ · 20 PTS','+4'],['08','Ourense','14 PJ · 20 PTS','-2'],['09','Amorebieta','14 PJ · 20 PTS','-3'],['10','Gernika','14 PJ · 18 PTS','+5'],['11','CD Basconia','14 PJ · 18 PTS','-1'],['12','Coruxo','14 PJ · 17 PTS','-1'],['13','Rayo Cantabria','14 PJ · 16 PTS','-5'],['14','Llanera','14 PJ · 16 PTS','-7'],['15','Arosa','14 PJ · 14 PTS','-5'],['16','Marino Luanco','14 PJ · 11 PTS','-7'],['17','Gimnástica Torrelavega','14 PJ · 11 PTS','-12'],['18','Atlético Astorga','14 PJ · 9 PTS','-9']] },
  formula1: { title:'Clasificación final · pilotos · puntos', rows:[['01','K. Antonelli','Mercedes','442 PTS'],['02','M. Verstappen','Red Bull Racing','341 PTS'],['03','G. Russell','Mercedes','294 PTS'],['04','L. Norris','McLaren','284 PTS'],['05','L. Hamilton','Ferrari','283 PTS'],['06','C. Leclerc','Ferrari','262 PTS'],['07','O. Piastri','McLaren','200 PTS'],['08','I. Hadjar','Red Bull Racing','130 PTS']] },
  tenis: { title:'Ranking ATP · Top 5 · puntos oficiales', rows:[['01','J. Sinner','Italia','12.800 PTS'],['02','A. Zverev','Alemania','7.790 PTS'],['03','C. Alcaraz','España','7.160 PTS'],['04','F. Auger-Aliassime','Canadá','4.640 PTS'],['05','N. Djokovic','Serbia','3.770 PTS']] },
  acb: { title:'Clasificación ACB · balance', rows:[['01','Real Madrid','9-0','100%'],['02','Valencia Basket','8-2','80%'],['03','La Laguna Tenerife','8-2','80%'],['04','Kosner Baskonia','6-4','60%'],['05','Barça','6-4','60%'],['06','Río Breogán','6-4','60%'],['07','Casademont Zaragoza','6-4','60%'],['08','Surne Bilbao','6-4','60%'],['09','Unicaja','5-5','50%'],['10','FIATC Girona','5-5','50%'],['11','UCAM Murcia','4-6','40%'],['12','Monbus Obradoiro','4-6','40%'],['13','Leyma Coruña','4-6','40%'],['14','Kids&Us Manresa','4-6','40%'],['15','Asisa Joventut','3-7','30%'],['16','Recoletas Salud Burgos','3-7','30%'],['17','iLERNA Lleida','1-9','10%'],['18','MoraBanc Andorra','1-9','10%']] },
  futsal: { title:'Liga Prime Futsal · Apertura · clasificación por puntos', rows:[['01','Palma Futsal','10 PJ · 30 PTS','+34 DG'],['02','Barça','9 PJ · 23 PTS','+35 DG'],['03','Jaén FS','10 PJ · 22 PTS','+17 DG'],['04','O Parrulo Ferrol','10 PJ · 20 PTS','+3 DG'],['05','Sur Seeds El Ejido','10 PJ · 16 PTS','+9 DG'],['06','Inter JP Financial','9 PJ · 16 PTS','+9 DG'],['07','Manzanares FS','10 PJ · 15 PTS','+4 DG'],['08','ElPozo Murcia Costa Cálida','10 PJ · 14 PTS','+1 DG'],['09','Peñíscola FS','10 PJ · 13 PTS','-5 DG'],['10','Viña Albali Valdepeñas','10 PJ · 13 PTS','-5 DG'],['11','Jimbee Cartagena','10 PJ · 13 PTS','-7 DG'],['12','Córdoba Patrimonio','10 PJ · 8 PTS','-13 DG'],['13','Noia Portus Apostoli','8 PJ · 7 PTS','-7 DG'],['14','CD Xota','10 PJ · 6 PTS','-32 DG'],['15','Catgas Energia Santa Coloma','10 PJ · 5 PTS','-20 DG'],['16','Wanapix Sala 10','10 PJ · 1 PTS','-23 DG']] }
};
tables['primera-rfef'].rows = [
  ['01','CD Lugo','15 PJ · 35 PTS','+12'],['02','UD Logroñés','15 PJ · 28 PTS','+9'],['03','Bilbao Athletic','15 PJ · 25 PTS','+6'],['04','Real Avilés Industrial','15 PJ · 24 PTS','+7'],['05','Pontevedra','15 PJ · 24 PTS','0'],['06','Mirandés','14 PJ · 23 PTS','+5'],['07','Ponferradina','15 PJ · 22 PTS','+1'],['08','Racing Ferrol','15 PJ · 22 PTS','-1'],['09','AD Mérida','14 PJ · 21 PTS','+6'],['10','Real Unión Club','15 PJ · 21 PTS','+3'],['11','Barakaldo','15 PJ · 21 PTS','0'],['12','CD Extremadura','14 PJ · 19 PTS','+6'],['13','Cultural Leonesa','15 PJ · 19 PTS','+3'],['14','CP Cacereño','15 PJ · 18 PTS','-5'],['15','CD Coria','15 PJ · 17 PTS','-2'],['16','Zamora CF','14 PJ · 16 PTS','-2'],['17','Unionistas CF','15 PJ · 16 PTS','-8'],['18','Arenas de Getxo','15 PJ · 14 PTS','-14'],['19','Deportivo Fabril','15 PJ · 13 PTS','-9'],['20','UD Ourense','15 PJ · 9 PTS','-17']
];
tables['primera-rfef-grupo2'] = { title:'Clasificación · Grupo 2 · BeSoccer', rows:[
  ['01','Real Zaragoza','14 PJ · 31 PTS','+15'],['02','Villarreal B','15 PJ · 28 PTS','+14'],['03','FC Cartagena','15 PJ · 28 PTS','+11'],['04','UD Ibiza','15 PJ · 27 PTS','+12'],['05','Alcorcón','15 PJ · 26 PTS','+11'],['06','Real Murcia','15 PJ · 23 PTS','+1'],['07','Real Jaén','15 PJ · 23 PTS','0'],['08','UE Sant Andreu','15 PJ · 22 PTS','+12'],['09','Hércules','15 PJ · 21 PTS','-4'],['10','Antequera CF','15 PJ · 20 PTS','+4'],['11','Atlético Madrileño','15 PJ · 19 PTS','-1'],['12','Gimnàstic Tarragona','15 PJ · 19 PTS','-2'],['13','Huesca','15 PJ · 18 PTS','+1'],['14','CE Europa','15 PJ · 18 PTS','-1'],['15','Algeciras CF','15 PJ · 17 PTS','-4'],['16','Rayo Majadahonda','15 PJ · 16 PTS','-6'],['17','CD Teruel','15 PJ · 14 PTS','-7'],['18','Juventud Torremolinos','15 PJ · 11 PTS','-12'],['19','RM Castilla','15 PJ · 10 PTS','-9'],['20','Águilas FC','15 PJ · 6 PTS','-8']
]};

const metrics = {
  motogp:[['Situación','Pretemporada','Nueva temporada en preparación'],['Novedad técnica','850 cc','Nueva era del campeonato'],['Tests','Valencia','Primeras referencias'],['Seguimiento','MotoGP · Moto2 · Moto3','Clasificación final y noticias']],
  'primera-rfef':[['Máximo goleador','Datos RFEF','Por jornada y grupo'],['Máximo asistente','Datos RFEF','Por jornada y grupo'],['Puntos clave','Clasificación','Ascenso · playoff · descenso'],['Próximo foco','Jornada 15','Horarios oficiales']],
  'segunda-rfef':[['Máximo goleador','Datos RFEF','Por grupo'],['Máximo asistente','Datos RFEF','Por grupo'],['Líder destacado','Barça B','25 puntos · Grupo 2'],['Próxima jornada','Jornada 12','Calendario RFEF']],
  formula1:[['Campeón 2026','Kimi Antonelli','Mercedes · 442 pts'],['Subcampeón','Max Verstappen','Red Bull Racing · 341 pts'],['Equipo campeón','Mercedes','Clasificación de constructores'],['Situación','Pretemporada','Tests y presentaciones']],
  tenis:[['Número 1','Jannik Sinner','12.800 puntos'],['Más títulos','Clasificación ATP','Temporada 2026'],['Aces y victorias','Datos del torneo','Estadísticas oficiales'],['Torneo actual','ATP Finals','Turín · 15–22 noviembre']],
  acb:[['Máximo anotador','Estadísticas ACB','Puntos por partido'],['Máximo asistente','Estadísticas ACB','Asistencias por partido'],['Mejor reboteador','Estadísticas ACB','Rebotes por partido'],['Mejor balance','Real Madrid','8 victorias · 0 derrotas']],
  ciclismo:[['Líder general','Clasificación oficial','Tiempo acumulado'],['Ganador de etapa','Resultados','Última etapa'],['Líder de montaña','Clasificación','Premios de montaña'],['Próxima gran vuelta','Calendario 2027','Giro · Tour · Vuelta']],
  futsal:[['Máximo goleador','BeSoccer','Goles en Liga Prime'],['Partidos jugados','SofaScore','Resultados y calendario'],['Líder por puntos','Clasificación','Liga Prime Futsal'],['Copa del Rey','RFEF','Eliminatorias y resultados']]
};

const leaders = {
  'primera-rfef': { scorerTitle:'Top 5 goleadores', assistTitle:'Top asistentes', scorers:[['A. Morales','10 goles · 13 PJ','UD Logroñés · coef. 0,77'],['Albert García','10 goles · 15 PJ','Villarreal B · coef. 0,67'],['M. Siverio','9 goles · 12 PJ','Real Jaén · coef. 0,75'],['Á. Santamaría','8 goles · 14 PJ','Real Avilés Industrial · coef. 0,57'],['Destiny','8 goles · 14 PJ','Antequera CF · coef. 0,57']], assists:[['Esteban Aparicio','7 asistencias · 15 PJ','Alcorcón · coef. 0,47'],['David Astals','6 asistencias · 15 PJ','UD Ibiza · coef. 0,40'],['Diego Díaz','6 asistencias · 13 PJ','CD Extremadura · coef. 0,46'],['Jaume Jardí','5 asistencias · 14 PJ','Real Zaragoza · coef. 0,36'],['Westerveld','1 asistencia · 12 PJ','Real Zaragoza · coef. 0,08']]},
  'segunda-rfef': { scorerTitle:'Top 5 goleadores · global', assistTitle:'Top 5 asistentes · global', scorers:[['J. Pérez','11 goles · 14 PJ','CD Castellón B · coef. 0,79'],['Juan Antonio','10 goles · 14 PJ','Club Atlético Central · coef. 0,71'],['L. Pinillos','9 goles · 11 PJ','Deportivo Alavés B · coef. 0,82'],['José Carrillo','9 goles · 11 PJ','UCAM Murcia · coef. 0,82'],['Dani Aquino','9 goles · 14 PJ','UCAM Murcia · coef. 0,64']], assists:[['Karim','6 asistencias · 11 PJ','UCAM Murcia · coef. 0,55'],['Jacobo De Oro','5 asistencias · 10 PJ','CD Castellón B · coef. 0,50'],['M. Solórzano','5 asistencias · 12 PJ','Rayo Cantabria · coef. 0,42'],['Ale Sánchez','5 asistencias · 12 PJ','Bergantiños FC · coef. 0,42'],['Víctor Morillo','5 asistencias · 12 PJ','CD Guadalajara · coef. 0,42']]},
  futsal: { scorerTitle:'Top 5 goleadores globales · Liga Prime Futsal', assistTitle:'Asistencias', scorers:[['Adolfo','9 goles · 3 PJ','Barça · coef. 3,00'],['Javi Alonso','8 goles · 3 PJ','Manzanares FS · coef. 2,67'],['Cecilio','7 goles · 2 PJ','Inter FS · coef. 3,50'],['C. Rubio','7 goles · 3 PJ','El Ejido FS · coef. 2,33'],['Novoa','7 goles · 5 PJ','O Parrulo Ferrol · coef. 1,40']], assists:[['Consulta BeSoccer','—','Ranking de asistencias no visible en el resumen actual'],['Datos en actualización','—','Se mostrará cuando la fuente lo publique'],['Fuente','BeSoccer','Primera División Futsal 2026/27']]},
  acb: { scorerTitle:'Top 5 anotadores · puntos por partido', assistTitle:'Top 5 asistentes · asistencias por partido', scorers:[['Alonzo Verge Jr.','21,00','Promedio anotador'],['Jassel Pérez','20,62','Promedio anotador'],['Nicolás Laprovittola','19,10','Promedio anotador'],['M. Forrest','17,50','Promedio anotador'],['Theo Maledon','17,14','Promedio anotador']], assists:[['James Akinjo','7,56','Asistencias por partido'],['Ricky Rubio','7,00','Asistencias por partido'],['Alonzo Verge Jr.','7,00','Asistencias por partido'],['Guillem Vives','6,00','Asistencias por partido'],['R. Bolton','5,70','Asistencias por partido']]},
  motogp: { scorerTitle:'Clasificación final · MotoGP', assistTitle:'Pretemporada y novedades', scorers:[['M. Márquez','clasificación final','Ducati Lenovo'],['J. Martín','clasificación final','Aprilia Racing'],['M. Bezzecchi','clasificación final','Aprilia Racing'],['P. Acosta','clasificación final','Red Bull KTM'],['F. Bagnaia','clasificación final','Ducati Lenovo']], assists:[['Tests','Valencia','Primeras referencias'],['Reglamento','850 cc','Nueva generación'],['Paddock','Presentaciones','Equipos y pilotos'],['Moto2','Pretemporada','Seguimiento de la categoría'],['Moto3','Pretemporada','Seguimiento de la categoría']]},
  formula1: { scorerTitle:'Top 5 pilotos', assistTitle:'Top 5 equipos', scorers:[['K. Antonelli','390 pts','Mercedes'],['M. Verstappen','279 pts','Red Bull Racing'],['G. Russell','262 pts','Mercedes'],['L. Hamilton','261 pts','Ferrari'],['C. Leclerc','249 pts','Ferrari']], assists:[['Mercedes','652 pts','constructores'],['Ferrari','510 pts','constructores'],['Red Bull Racing','415 pts','constructores'],['McLaren','398 pts','constructores'],['Racing Bulls','114 pts','constructores']]},
  tenis: { scorerTitle:'Top 5 ranking ATP', assistTitle:'Torneos y cuadro actual', scorers:[['J. Sinner','12.800 pts','Italia · nº 1'],['A. Zverev','7.790 pts','Alemania · nº 2'],['C. Alcaraz','7.160 pts','España · nº 3'],['F. Auger-Aliassime','4.640 pts','Canadá · nº 4'],['N. Djokovic','3.770 pts','Serbia · nº 5']], assists:[['Nitto ATP Finals','Turín','torneo destacado'],['Grupo A','Sinner · Zverev','fase final'],['Grupo B','Alcaraz · Djokovic','fase final'],['Next Gen ATP Finals','próximo torneo','jóvenes talentos'],['Australian Open','próximo Grand Slam','inicio de temporada']]},
  ciclismo: { scorerTitle:'Top 5 clasificaciones', assistTitle:'Top 5 focos del pelotón', scorers:[['Clasificación general','—','según carrera'],['Ganador de etapa','—','última etapa'],['Montaña','—','premios de montaña'],['Puntos','—','clasificación por puntos'],['Jóvenes','—','clasificación jóvenes']], assists:[['Carretera','actualidad','grandes vueltas'],['MTB','actualidad','montaña'],['Gravel','actualidad','nuevas pruebas'],['Ciclocross','actualidad','calendario'],['Femenino','actualidad','competición']]}
};

const articles = {
  motogp:[['Marc Márquez cierra 2026 como campeón del mundo de MotoGP','El piloto de Ducati Lenovo culmina una temporada histórica en lo más alto de la categoría reina con 459 puntos. Su título pone el broche a un campeonato decidido por la regularidad y la velocidad durante todo el año.','https://www.motogp.com/es/news/latest-news'],['Manuel González gana el título de Moto2 en una última vuelta de infarto','El español se proclama campeón tras un desenlace decidido en la última curva de Valencia. La diferencia final con Izan Guevara fue de apenas medio punto, uno de los finales más ajustados de la historia de la categoría.','https://www.motogp.com/es/news/latest-news'],['Máximo Quiles se corona campeón del mundo de Moto3','El piloto del CFMOTO Valresa Aspar Team termina la temporada al frente con 433 puntos, por delante de David Almansa y Álvaro Carpe, después de una campaña marcada por sus victorias y su constancia.','https://www.motogp.com/es/news/latest-news'],['Quartararo lidera el Test de Valencia en el inicio de la era de 850 cc','Fabio Quartararo fue el más rápido del test con Honda, con un 1:29.271. Fermín Aldeguer terminó segundo a 0.125 segundos y Pedro Acosta tercero a solo 0.003 del piloto español. Marc Márquez acabó quinto.','https://www.motogp.com/es/news/2026/12/01/valencia-test-end-of-day-report/1269553']],
  'primera-rfef':[['La RFEF concentra horarios, actas y clasificación','La Primera Federación tiene en la plataforma oficial su calendario, las actas y la tabla de cada grupo. En Arena Sports la noticia se presentará con la lectura deportiva de la jornada: quién sube, quién entra en playoff y quién se complica.','https://rfef.es/es/competiciones/primera-federacion'],['La jornada 15 entra en el foco','Los horarios y televisiones publicados por la RFEF permiten preparar la jornada con antelación y seguir los partidos con contexto, no solo con el marcador final.','https://rfef.es/es/competiciones/primera-federacion']],
  'segunda-rfef':[['Sestao River se escapa en el Grupo 1','El conjunto vasco lidera el Grupo 1 con 33 puntos y una diferencia de goles de +13. Alavés B y Eibar B marchan empatados a 26, mientras Real Oviedo Vetusta y Compostela completan la zona alta. La pelea por el ascenso directo y el playoff queda muy abierta.','https://www.sofascore.com/es/football/tournament/spain/segunda-federacion/544'],['Recreativo manda en un Grupo 4 muy apretado','El Recreativo encabeza el Grupo 4 con 31 puntos, seguido por Ciudad de Lucena con 26 y Xerez CD con 25. El líder también presenta uno de los mejores registros ofensivos de la competición, con 32 goles a favor.','https://marcadores.rfef.es/pnfg/NPcd/NFG_Mov_LstGruposCompeticion?cod_primaria=&buscar=1&codcompeticion=33836091&rt=1'],['Pérez y Juan Antonio encabezan la lucha por el gol','J. Pérez, del CD Castellón B, lidera la tabla global de goleadores con 11 tantos. Juan Antonio suma 10 y, con nueve goles, aparecen Lander Pinillos, José Carrillo y Dani Aquino. En asistencias, Karim marca el ritmo con seis pases decisivos.','https://es.besoccer.com/competicion/rankings/segunda_division_rfef']],
  formula1:[['Kimi Antonelli cierra 2026 como campeón del mundo','El piloto de Mercedes termina la temporada en lo más alto con 442 puntos y confirma una campaña histórica. Verstappen acaba segundo y Russell completa el podio del campeonato.','https://www.formula1.com/en/latest/article/antonelli-crowned-youngest-ever-f1-champion-as-verstappen-wins-eventful-mexico-city-grand-prix.xpMMeef0KmRURs9IDs3LH'],['Mercedes también conquista el campeonato de equipos','La escudería alemana culmina el año como referencia del campeonato y convierte la regularidad de sus pilotos en el gran argumento de su título.','https://www.formula1.com/'],['La pretemporada ya concentra toda la atención','Presentaciones, tests y novedades técnicas empiezan a marcar la agenda mientras los equipos preparan sus monoplazas para la próxima temporada.','https://www.formula1.com/']],
  tenis:[['Sinner encabeza el ranking ATP','La clasificación oficial consultada coloca a Jannik Sinner en el número uno, seguido por Alexander Zverev y Carlos Alcaraz. Mostraremos siempre la fecha de actualización junto al ranking.','https://www.atptour.com/es/rankings/singles'],['Turín reúne a los mejores del año','Las ATP Finals se disputan en Turín del 15 al 22 de noviembre. La cobertura incluirá grupos, partidos, resultados y la carrera hacia el torneo.','https://www.atptour.com/en/tournaments/']],
  acb:[['El Real Madrid sigue invicto','La Jornada 8 dejó al Real Madrid ganando en Vitoria ante Baskonia por 98-84. El equipo mantiene un balance perfecto y encabeza la lectura competitiva de la Liga Endesa.','https://acb.com/es/liga/calendario'],['La Jornada 9 ya tiene sus primeros duelos','La siguiente jornada arranca el 21 de noviembre con Burgos-Unicaja, Manresa-Andorra y UCAM Murcia-Casademont Zaragoza, entre otros partidos.','https://acb.com/es/liga/calendario']],
  ciclismo:[['El pelotón mira a las grandes vueltas','La actualidad de eCiclismo combina noticias de carretera, equipos y próximas carreras. La sección de Arena Sports separará cada historia por competición y tipo de ciclismo.','https://www.esciclismo.com/'],['La actualidad también pasa por MTB y ciclocross','Además de la carretera, eCiclismo mantiene apartados para montaña, gravel, pista, BMX y ciclocross. Cada noticia se mostrará con una etiqueta visual para entender rápidamente la disciplina.','https://www.esciclismo.com/']],
  futsal:[['Palma Futsal domina la Apertura','Palma Futsal lidera la clasificación con 30 puntos en 10 partidos, pleno de victorias y una diferencia de +34. Barça es segundo con 23 puntos y Jaén FS completa el podio con 22.','https://www.sofascore.com/es/futsal/tournament/spain/primera-division/593'],['La lucha por los playoffs se aprieta','O Parrulo Ferrol marcha cuarto con 20 puntos, mientras Sur Seeds El Ejido e Inter JP Financial suman 16. La pelea por las plazas altas queda abierta antes del cambio de fase.','https://www.esfutsal.es/primera-division/2026-2027/clasificacion'],['Adolfo encabeza la tabla de goleadores','El jugador del Barça suma nueve goles y lidera la clasificación de goleadores, seguido por Javi Alonso con ocho y Cecilio con siete.','https://es.besoccer.com/competicion/rankings/primera_division_futsal']]
};
articles['primera-rfef'] = [
  ['Lugo mantiene el liderato tras la Jornada 15','El CD Lugo sigue primero del Grupo 1 con 35 puntos. UD Logroñés es segundo con 28 y Bilbao Athletic alcanza la tercera plaza con 25, mientras la zona de playoff se aprieta con Real Avilés y Pontevedra empatados a 24.','https://es.besoccer.com/competicion/clasificacion/primera_division_rfef'],
  ['El Athletic B gana el derbi y la Cultural se hace fuerte en casa','Bilbao Athletic venció 3-1 al Barakaldo y encadena una dinámica positiva. La Cultural Leonesa también sumó una victoria importante ante Racing Ferrol por 3-0, resultado que la acerca a la pelea por la zona alta.','https://es.besoccer.com/competicion/primera_division_rfef'],
  ['Zaragoza conserva el liderato del Grupo 2','El Real Zaragoza cerró la Jornada 15 con 31 puntos tras ganar 1-0 al Águilas. Villarreal B y FC Cartagena quedan a tres puntos, mientras UD Ibiza y Alcorcón siguen dentro de la pelea por las posiciones de promoción.','https://es.besoccer.com/competicion/clasificacion/primera_division_rfef'],
  ['La Jornada 16 deja duelos directos por arriba','La próxima jornada enfrenta a equipos de la zona alta como Lugo y Cultural Leonesa, Real Unión y Pontevedra, además de Castilla-Zaragoza y Cartagena-Atlético Madrileño en el Grupo 2.','https://es.besoccer.com/competicion/primera_division_rfef']
];

const type = new URLSearchParams(location.search).get('tipo') || 'motogp';
const sport = data[type] || data.motogp;
if (type === 'acb') {
  Object.assign(sport, {
    hero:'Jornada 11',
    lead:'La Jornada 10 ya está cerrada y la Liga Endesa encara una nueva ronda con el Real Madrid invicto en lo más alto.',
    intro:'La sección ACB queda actualizada con todos los resultados de la Jornada 10, los nueve partidos de la Jornada 11, la clasificación tras diez encuentros y las estadísticas individuales de la competición.',
    facts:[['Balance destacado','Real Madrid: 10-0'],['Última jornada','Jornada 10'],['Próxima jornada','Jornada 11'],['Apartados','Partidos · clasificación · estadísticas']],
    sections:[['Resultados de la Jornada 10','La jornada dejó el 116-78 del Real Madrid ante MoraBanc Andorra, el 116-102 de Surne Bilbao frente a Obradoiro y victorias de La Laguna Tenerife, Río Breogán, Manresa, Girona, Burgos, Baskonia y Valencia.'],['Clasificación actual','Real Madrid sigue líder invicto. Valencia y La Laguna Tenerife comparten 8-2, mientras Baskonia, Barça, Río Breogán, Zaragoza y Bilbao forman un grupo de seis victorias.'],['La Jornada 11, en marcha','La nueva jornada reúne duelos como Barça–iLERNA Lleida, Baskonia–Obradoiro, Leyma Coruña–Real Madrid, Joventut–Valencia y Murcia–Unicaja.']]
  });
  tables.acb = { title:'Clasificación ACB · Jornada 10', rows:[['1','Real Madrid','10 PJ · 10-0','+202'],['2','Valencia Basket','10 PJ · 8-2','+124'],['3','La Laguna Tenerife','10 PJ · 8-2','+86'],['4','Kosner Baskonia','10 PJ · 6-4','+59'],['5','Barça','10 PJ · 6-4','+26'],['6','Río Breogán','10 PJ · 6-4','+25'],['7','Casademont Zaragoza','10 PJ · 6-4','+25'],['8','Surne Bilbao','10 PJ · 6-4','+6'],['9','Unicaja','10 PJ · 5-5','+39'],['10','FIATC Girona','10 PJ · 5-5','-61'],['11','UCAM Murcia','10 PJ · 4-6','-18'],['12','Monbus Obradoiro','10 PJ · 4-6','-73'],['13','Leyma Coruña','10 PJ · 4-6','-78'],['14','Kids&Us Manresa','10 PJ · 4-6','-79'],['15','Asisa Joventut','10 PJ · 3-7','-10'],['16','Recoletas Salud Burgos','10 PJ · 3-7','-28'],['17','iLERNA Lleida','10 PJ · 1-9','-122'],['18','MoraBanc Andorra','10 PJ · 1-9','-123']] };
  leaders.acb = { scorerTitle:'Top anotadores · Jornada 11', assistTitle:'Top asistentes · Jornada 11', scorers:[['Alonzo Verge Jr.','21,00 puntos','Promedio actual'],['Jassel Pérez','20,62 puntos','Promedio actual'],['Nicolás Laprovittola','19,10 puntos','Promedio actual'],['Michael Forrest','17,50 puntos','Promedio actual'],['Theo Maledon','17,14 puntos','Promedio actual']], assists:[['James Akinjo','7,56 asistencias','Promedio actual'],['Ricky Rubio','7,00 asistencias','Promedio actual'],['Alonzo Verge Jr.','7,00 asistencias','Promedio actual'],['Guillem Vives','6,00 asistencias','Promedio actual'],['R. Bolton','5,70 asistencias','Promedio actual']] };
  articles.acb = [['Alonzo Verge Jr. lidera la anotación de la Jornada 10','El exterior de UCAM Murcia fue el máximo anotador de la jornada, mientras Chris Duarte fue elegido jugador más destacado por su impacto global.','https://acb.com/es/liga'],['Real Madrid mantiene el pleno tras diez jornadas','El líder superó con claridad a MoraBanc Andorra y conserva un balance de 10-0 antes de afrontar la Jornada 11.','https://acb.com/es/liga/clasificacion'],['La Jornada 11 reúne nueve partidos','Barça–Lleida, Baskonia–Obradoiro, Leyma Coruña–Real Madrid y Joventut–Valencia destacan en la nueva ronda de la Liga Endesa.','https://acb.com/es/liga/partidos']];
}

const content = document.querySelector('#sport-content');
if (type === 'acb') articles.acb = [
  ['Alonzo Verge firma la actuación ofensiva de la Jornada 10','El exterior de UCAM Murcia fue el máximo anotador de la jornada con 21 puntos. Su producción puso el foco en un equipo que sigue buscando acercarse a la zona alta.','https://acb.com/es/liga'],
  ['El Real Madrid convierte el 10-0 en una declaración de intenciones','El líder arrolló a MoraBanc Andorra por 116-78 y volvió a repartir protagonismo: hasta ocho jugadores alcanzaron dobles dígitos de valoración. La racha ya marca el ritmo de la Liga Endesa.','https://acb.com/es/liga/clasificacion'],
  ['La Jornada 11 pone a prueba a los perseguidores','Barça–Lleida, Baskonia–Obradoiro y Joventut–Valencia concentran varios focos de la nueva ronda. El Real Madrid también defiende su pleno ante Leyma Coruña, mientras la pelea por las plazas de playoff por el título empieza a apretarse.','https://acb.com/es/liga/partidos']
];
document.title = `${sport.name} | Arena Sports`;
const table = tables[type] || tables.motogp;
const news = articles[type] || articles.motogp;
const pointsTable = ['primera-rfef','segunda-rfef','futsal'].includes(type);
const tableZone = (position) => { const place = Number(position); if (type === 'primera-rfef' || type === 'segunda-rfef') return place === 1 ? 'zone-promotion' : place <= 5 ? 'zone-playoff' : place >= (type === 'primera-rfef' ? 18 : 16) ? 'zone-relegation' : ''; if (type === 'futsal') return place <= 8 ? 'zone-playoff' : place >= 15 ? 'zone-relegation' : ''; if (type === 'acb') return place <= 8 ? 'zone-competition' : place >= 17 ? 'zone-relegation' : ''; return ''; };
const displayPosition = (position) => String(position).replace(/^0+(?=\d)/, '');
const tableRowMarkup = (row) => { const position = displayPosition(row[0]); const zone = tableZone(position); if (!pointsTable) return `<div class="table-row ${zone}"><span>${position}</span><strong>${row[1]}</strong><small>${row[2]}</small><b>${row[3]}</b></div>`; const [played = row[2], points = row[3]] = String(row[2]).split(' · '); return `<div class="table-row ${zone}"><span>${position}</span><strong>${row[1]}</strong><small>${played}</small><b>${points}</b></div>`; };
const classificationLegend = ['primera-rfef','segunda-rfef','futsal','acb'].includes(type) ? `<div class="classification-legend"><span><i class="legend-promotion"></i> Ascenso / directo</span><span><i class="legend-playoff"></i> Playoff o competición</span><span><i class="legend-relegation"></i> Descenso</span></div>` : '';
const tableRows = table.rows.map(tableRowMarkup).join('');
const newsCards = news.map((item, index) => `<article class="article-card"><button class="article-open" data-article="${index}"><span class="category">${sport.name}</span><h3>${item[0]}</h3><p>${item[1]}</p><span class="text-link">Leer análisis completo <span>→</span></span></button></article>`).join('');
const metricCards = (metrics[type] || metrics.motogp).map(([label,value,detail]) => `<div class="metric-card"><span class="category">${label}</span><strong>${value}</strong><small>${detail}</small></div>`).join('');
const leaderData = leaders[type] || leaders.motogp;
const leaderList = (items) => items.map((item,index) => `<div class="leader-row"><span>${String(index + 1).padStart(2,'0')}</span><strong>${item[0]}</strong><b>${item[1]}</b><small>${item[2]}</small></div>`).join('');
const leaderSource = 'Datos oficiales';
const leaderBlocks = `<section class="leaderboards"><div class="leaderboard-card"><div class="detail-heading"><h2>${leaderData.scorerTitle}</h2><span class="detail-note">${type === 'futsal' ? 'BeSoccer' : leaderSource}</span></div>${leaderList(leaderData.scorers)}</div>${type === 'futsal' ? '' : `<div class="leaderboard-card"><div class="detail-heading"><h2>${leaderData.assistTitle}</h2><span class="detail-note">${leaderSource}</span></div>${leaderList(leaderData.assists)}</div>`}</section>`;
const isFootball = ['primera-rfef','segunda-rfef'].includes(type);
const footballExtras = isFootball ? `<nav class="competition-tabs" aria-label="Apartados de la competición"><a href="#resumen">Resumen</a><a href="#partidos">Partidos</a><a href="#clasificacion">Clasificación</a><a href="#estadisticas">Estadísticas</a><a href="#noticias">Noticias</a>${type === 'segunda-rfef' ? '' : '<a href="#equipos">Equipos</a>'}</nav><section class="football-panel" id="partidos"><div class="detail-heading"><div><p class="eyebrow"><span></span> Centro de partidos</p><h2>Partidos y resultados</h2></div><span class="detail-note">Jornada actual · todos los grupos</span></div><div class="match-filters"><button class="selected">Todos</button><button>En directo</button><button>Próximos</button></div><div class="match-grid"><article class="match-card"><span class="category">JORNADA 15 · SÁBADO</span><small>12:00 · Campo principal</small><strong>Real Unión Club <b>—</b> SD Ponferradina</strong><em>Previa</em></article><article class="match-card"><span class="category">JORNADA 15 · DOMINGO</span><small>16:00 · Estadio municipal</small><strong>CD Lugo <b>—</b> Unionistas</strong><em>Previa</em></article><article class="match-card"><span class="category">ÚLTIMO RESULTADO</span><small>Jornada anterior · Final</small><strong>Equipo local <b>1–1</b> Equipo visitante</strong><em>Finalizado</em></article></div></section>` : '';
const commonTabs = `<nav class="competition-tabs" aria-label="Apartados del deporte"><a href="#resumen">Resumen</a><a href="#clasificacion">Clasificación</a>${type === 'motogp' ? '<a href="#noticias">Noticias</a>' : '<a href="#estadisticas">Estadísticas</a><a href="#noticias">Noticias</a>'}${type === 'futsal' ? '<a href="#copa-del-rey">Copa del Rey</a>' : type === 'motogp' ? '' : '<a href="#equipos">Protagonistas</a>'}</nav>`;
const footballStats = isFootball ? leaderBlocks.replace('class="leaderboards"', 'class="leaderboards football-player-stats" id="estadisticas"') : '';
const scoreboardPanel = `<section class="competition-overview"><div class="featured-event"><div><span class="category">EVENTO DESTACADO</span><h2>${sport.hero}</h2><p>${sport.lead}</p></div><strong>›</strong></div><div class="overview-side"><div><span class="category">PRÓXIMO EVENTO</span><b>${sport.facts[0][1]}</b><small>${sport.facts[1][1]}</small></div>${type === 'segunda-rfef' ? '' : '<div><span class="category">FORMA / CONTEXTO</span><div class="form-pills"><i>W</i><i>W</i><i>D</i><i>W</i><i>L</i></div><small>Últimos datos disponibles</small></div>'}</div></section>`;
const sportSpecificPanels = {
  acb: `<section class="sport-specific basketball-specific"><div class="specific-heading"><div><p class="eyebrow"><span></span> Liga Endesa</p><h2>Partidos y resultados</h2></div><div class="specific-switch acb-match-switch"><button class="selected" data-acb-matches="all">Todos</button><button data-acb-matches="played">Jugados</button><button data-acb-matches="upcoming">Próximos</button></div></div><div class="futsal-fixtures" id="acb-match-list"></div></section>`,
  tenis: `<section class="sport-specific tennis-specific"><div class="specific-heading"><div><p class="eyebrow"><span></span> Tenis</p><h2>Ranking, torneos y cuadro</h2></div><div class="specific-switch tennis-tour-switch"><button class="selected" data-tennis-tour="atp">ATP</button><button data-tennis-tour="wta">WTA</button><button data-tennis-tour="dobles">Dobles</button></div></div><div class="tennis-grid"><article class="ranking-card" id="tennis-ranking-card"><div class="card-heading"><h3>Top 5 ranking ATP</h3><a href="#clasificacion">Ver completo</a></div><div class="tennis-rank"><span>01</span><strong>J. Sinner</strong><b>12.800</b></div><div class="tennis-rank"><span>02</span><strong>A. Zverev</strong><b>7.790</b></div><div class="tennis-rank"><span>03</span><strong>C. Alcaraz</strong><b>7.160</b></div><div class="tennis-rank"><span>04</span><strong>F. Auger-Aliassime</strong><b>4.640</b></div><div class="tennis-rank"><span>05</span><strong>N. Djokovic</strong><b>3.770</b></div></article><article class="tournament-card" id="tennis-tournament-card"><span class="category">TORNEO DESTACADO · ATP FINALS</span><h3>Nitto ATP Finals</h3><p>Ocho jugadores, dos grupos y semifinales.</p><div class="bracket-row"><strong>Grupo A</strong><span>Sinner · Zverev</span><b>Clasificación</b></div><div class="bracket-row"><strong>Grupo B</strong><span>Alcaraz · Djokovic</span><b>Clasificación</b></div><small>Los dos mejores de cada grupo avanzan a semifinales · Ocho jugadores · pista dura indoor.</small></article></div><div class="tennis-upcoming"><article><span class="category">PRÓXIMO TORNEO</span><h3>Next Gen ATP Finals</h3><p>Final de temporada · jóvenes talentos</p></article><article><span class="category">PRÓXIMO CURSO</span><h3>United Cup y gira australiana</h3><p>Preparación para el inicio de la nueva temporada</p></article><article><span class="category">GRAND SLAM</span><h3>Australian Open</h3><p>Primer gran torneo del año</p></article></div></section>`,
  ciclismo: `<section class="sport-specific cycling-specific"><div class="specific-heading"><div><p class="eyebrow"><span></span> Ciclismo</p><h2>Carreras, etapas y clasificaciones</h2></div><div class="specific-switch"><button class="selected">Todas</button><button>Hombres</button><button>Mujeres</button></div></div><div class="cycling-race-grid"><article class="stage-card"><span class="category">PRÓXIMA ETAPA</span><h3>Vuelta a España</h3><p>Etapa 12 · Granada → Sierra Nevada</p><div class="stage-route"><span>GRX</span><i></i><span>SNV</span></div><strong>189 km <small>Alta montaña</small></strong></article><article class="cycling-classification"><div class="card-heading"><h3>Clasificación general</h3><a href="#clasificacion">Ver todo</a></div><div><span class="rank">01</span><strong>R. Evenepoel</strong><b>42h 18'</b></div><div><span class="rank">02</span><strong>T. Pogacar</strong><b>+18''</b></div><div><span class="rank">03</span><strong>J. Vingegaard</strong><b>+41''</b></div></article></div><div class="cycling-tags"><span>General</span><span>Montaña</span><span>Puntos</span><span>Jóvenes</span><span>Equipos</span></div></section>`,
  motogp: `<section class="sport-specific motor-specific"><div class="specific-heading"><div><p class="eyebrow"><span></span> MotoGP</p><h2>Noticias y clasificación</h2></div><div class="specific-switch moto-class-switch"><button class="selected" data-moto-class="motogp">MotoGP</button><button data-moto-class="moto2">Moto2</button><button data-moto-class="moto3">Moto3</button></div></div><div class="motor-grid"><article class="session-card"><span class="category">PRETEMPORADA</span><h3>Actualidad del paddock</h3><div class="session-row"><span>Test de Valencia</span><b>Quartararo · 1:29.271</b></div><div class="session-row"><span>Nueva era de 850 cc</span><b>Preparación</b></div><div class="session-row"><span>Cambios de pilotos</span><b>Noticias</b></div></article><article class="qualifying-card moto-classification-card"><span class="category">CLASIFICACIÓN FINAL</span><h3>Campeonato · MotoGP · puntos</h3><div><span>01</span><strong>M. Márquez</strong><b>459 PTS</b></div><div><span>02</span><strong>M. Bezzecchi</strong><b>419 PTS</b></div><div><span>03</span><strong>J. Martín</strong><b>416 PTS</b></div><p class="moto-note">Consulta la tabla completa más abajo.</p></article></div></section>`,
  formula1: `<section class="sport-specific motor-specific f1-specific"><div class="specific-heading"><div><p class="eyebrow"><span></span> Fórmula 1</p><h2>Noticias y clasificación</h2></div><div class="specific-switch f1-class-switch"><button class="selected">F1</button></div></div><div class="motor-grid"><article class="session-card"><span class="category">PRETEMPORADA</span><h3>Actualidad del paddock</h3><div class="session-row"><span>Presentación de monoplazas</span><b>Seguimiento</b></div><div class="session-row"><span>Tests de pretemporada</span><b>Preparación</b></div><div class="session-row"><span>Cambios técnicos y pilotos</span><b>Noticias</b></div></article><article class="qualifying-card"><span class="category">CLASIFICACIÓN FINAL</span><h3>Campeonato · F1 · puntos</h3><div><span>01</span><strong>K. Antonelli</strong><b>442 PTS</b></div><div><span>02</span><strong>M. Verstappen</strong><b>341 PTS</b></div><div><span>03</span><strong>G. Russell</strong><b>294 PTS</b></div><p class="moto-note">Consulta la tabla completa más abajo.</p></article></div></section>`,
  futsal: `<section class="sport-specific futsal-specific"><div class="specific-heading"><div><p class="eyebrow"><span></span> Fútbol sala</p><h2>Partidos y resultados</h2></div><div class="specific-switch"><button class="selected" data-futsal-phase="apertura">Apertura</button><button data-futsal-phase="clausura">Clausura</button></div></div><div class="match-filters futsal-match-filters"><button class="selected" data-futsal-matches="all">Todos</button><button data-futsal-matches="upcoming">Próximos</button><button data-futsal-matches="played">Jugados</button></div><div class="futsal-fixtures" id="futsal-match-list"></div></section>`,
  'primera-rfef': `<section class="sport-specific football-specific"><div class="specific-heading"><div><p class="eyebrow"><span></span> Primera Federación</p><h2>Partidos y resultados por grupos</h2></div><div class="specific-switch rfef-groups"><button class="selected" data-first-group="1">Grupo 1</button><button data-first-group="2">Grupo 2</button></div></div><div class="match-filters rfef-match-filters"><button class="selected" data-rfef-matches="all">Todos</button><button data-rfef-matches="upcoming">Próximos</button><button data-rfef-matches="played">Jugados</button></div><div class="futsal-fixtures" id="rfef-match-list"></div></section>`,
  'segunda-rfef': `<section class="sport-specific football-specific second-specific"><div class="specific-heading"><div><p class="eyebrow"><span></span> Segunda Federación</p><h2>Partidos por grupo</h2></div><div class="specific-switch rfef-groups"><button class="selected" data-rfef-group="33836092">Grupo 1</button><button data-rfef-group="33836093">Grupo 2</button><button data-rfef-group="33836094">Grupo 3</button><button data-rfef-group="33836095">Grupo 4</button><button data-rfef-group="33836096">Grupo 5</button></div></div><div class="match-filters rfef-match-filters"><button class="selected" data-rfef-matches="all">Todos</button><button data-rfef-matches="upcoming">Próximos</button><button data-rfef-matches="played">Jugados</button></div><div class="futsal-fixtures" id="rfef-match-list"></div></section>`
};
content.innerHTML = `<p class="eyebrow"><span></span> ${sport.kicker}</p><h1>${sport.title} <em>${sport.accent}</em></h1><div class="rich-hero ${sport.theme}"><div><span class="category">ACTUALIZACIÓN EDITORIAL</span><h2>${sport.hero}</h2><p>${sport.lead}</p></div></div><p class="rich-intro">${sport.intro}</p><div class="fact-grid">${sport.facts.map(([label,value]) => `<div><span class="category">${label}</span><strong>${value}</strong></div>`).join('')}</div><section class="detail-block"><div class="detail-heading"><div><p class="eyebrow"><span></span> Estadísticas</p><h2>Datos que importan</h2></div><span class="detail-note">Se actualizarán al conectar el feed oficial</span></div><div class="metrics-grid">${metricCards}</div></section>${leaderBlocks}<section class="detail-block"><div class="detail-heading"><div><p class="eyebrow"><span></span> Actualidad</p><h2>Noticias y análisis</h2></div><span class="detail-note">Pulsa un titular para leerlo aquí</span></div><div class="article-grid">${newsCards}</div></section><section class="detail-block"><div class="detail-heading"><div><p class="eyebrow"><span></span> Clasificación</p><h2>${table.title}</h2></div><span class="detail-note">Tabla completa dentro de Arena Sports</span></div><div class="table-card expanded" id="table-card">${tableRows}</div></section><div class="rich-sections">${sport.sections.map(([title,text]) => `<article><span class="category">${sport.name}</span><h2>${title}</h2><p>${text}</p></article>`).join('')}</div><div class="official-credit"><span><strong>Fuente consultada:</strong> ${sport.sourceName}</span><a href="${sport.source}" target="_blank" rel="noopener">Ver fuente oficial ↗</a></div>`;
const forbiddenLabels = /SofaScore|BeSoccer/gi;
const textWalker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
const textNodes = [];
while (textWalker.nextNode()) textNodes.push(textWalker.currentNode);
textNodes.forEach((node) => { node.nodeValue = node.nodeValue.replace(forbiddenLabels, 'Datos oficiales'); });
content.querySelector('#table-card')?.insertAdjacentHTML('afterend', classificationLegend);
content.querySelector('.rich-hero')?.setAttribute('id','resumen');
const blocks = content.querySelectorAll('.detail-block');
blocks[0]?.setAttribute('id','estadisticas');
blocks[1]?.setAttribute('id','noticias');
blocks[2]?.setAttribute('id','clasificacion');
if (type === 'segunda-rfef') {
  blocks[0]?.removeAttribute('id');
  blocks[0]?.classList.add('summary-metrics');
  content.querySelector('.leaderboards')?.setAttribute('id', 'estadisticas');
  content.querySelector('.rich-sections')?.remove();
}
if (isFootball) {
  content.querySelector('#partidos')?.remove();
  content.querySelector('.metrics-grid')?.closest('.detail-block')?.remove();
  content.querySelector('.leaderboards')?.remove();
  content.querySelector('.competition-tabs a[href="#estadisticas"]')?.remove();
  content.querySelector('.rich-hero').insertAdjacentHTML('afterend', footballExtras + footballStats);
  content.querySelector('#partidos')?.remove();
  content.querySelector('.rich-sections')?.setAttribute('id','equipos');
  content.querySelectorAll('.match-filters button').forEach((button) => button.addEventListener('click', () => { content.querySelectorAll('.match-filters button').forEach((item) => item.classList.remove('selected')); button.classList.add('selected'); }));
} else {
  content.querySelector('.rich-hero').insertAdjacentHTML('afterend', commonTabs);
  content.querySelector('.rich-sections')?.setAttribute('id','equipos');
}
content.querySelector('.competition-tabs')?.insertAdjacentHTML('afterend', scoreboardPanel);
content.querySelector('.competition-overview')?.insertAdjacentHTML('afterend', sportSpecificPanels[type] || sportSpecificPanels.motogp);
if (type === 'segunda-rfef' || type === 'primera-rfef') {
  const groupSwitch = content.querySelector('.rfef-groups');
  const classification = content.querySelector('#clasificacion');
  if (groupSwitch && classification) {
    groupSwitch.classList.add('classification-group-switch');
    classification.prepend(groupSwitch);
  }
}
if (type === 'futsal') {
  content.querySelectorAll('.detail-block').forEach((section) => {
    if (section.querySelector('h2')?.textContent.trim() === 'Datos que importan') section.remove();
  });
  content.querySelector('.leaderboards')?.setAttribute('id', 'estadisticas');
  const classificationBlock = content.querySelector('#clasificacion');
  const scorerBlock = content.querySelector('#estadisticas');
  if (classificationBlock && scorerBlock) {
    scorerBlock.classList.add('futsal-global-scorers');
    classificationBlock.after(scorerBlock);
  }
  content.insertAdjacentHTML('beforeend', '<section class="detail-block copa-del-rey-panel" id="copa-del-rey"><div class="detail-heading"><div><p class="eyebrow"><span></span> Copa del Rey</p><h2>Próximos partidos</h2></div><span class="detail-note">BeSoccer · 24 noviembre 2026</span></div><div class="copa-fixtures"><article><span class="category">1/128 · 24 NOV</span><strong>Pinseque — CD Leganés FS</strong><small>Próximo partido</small></article><article><span class="category">1/128 · 24 NOV</span><strong>Ye Faky — Ciudad de Móstoles FS</strong><small>Próximo partido</small></article><article><span class="category">1/128 · 24 NOV</span><strong>UD Coineña FS — Burela FS</strong><small>Próximo partido</small></article><article><span class="category">1/128 · 24 NOV</span><strong>Otxartabe CD — Union África Ceutí</strong><small>Próximo partido</small></article><article><span class="category">1/128 · 24 NOV</span><strong>Gran Canaria FS — Zambu Pinatar</strong><small>Próximo partido</small></article><article><span class="category">1/128 · 24 NOV</span><strong>Jumilla FS — Melistar Futsal</strong><small>Próximo partido</small></article></div></section>');
  const phaseSwitch = content.querySelector('[data-futsal-phase]')?.parentElement;
  const classification = content.querySelector('#clasificacion');
  if (phaseSwitch && classification) {
    phaseSwitch.classList.add('classification-group-switch');
    classification.prepend(phaseSwitch);
  }
}
if (type === 'segunda-rfef') {
  content.classList.add('second-rfef-simple');
  content.querySelector('.competition-overview')?.remove();
}
if (type === 'primera-rfef' || type === 'futsal') {
  content.classList.add(type === 'primera-rfef' ? 'first-rfef-simple' : 'futsal-simple');
  content.querySelector('.competition-overview')?.remove();
  content.querySelector('.rich-sections')?.remove();
  content.querySelector('.photo-strip')?.remove();
  content.querySelector('.competition-tabs a[href="#equipos"]')?.remove();
  if (type === 'futsal') {
    content.querySelector('#estadisticas')?.remove();
  }
}
if (type === 'motogp') {
  content.classList.add('motogp-simple');
  content.querySelector('.competition-overview')?.remove();
  const motoSwitch = content.querySelector('.moto-class-switch');
  const motoClassification = content.querySelector('#clasificacion');
  if (motoSwitch && motoClassification) {
    motoSwitch.classList.add('classification-group-switch');
    motoClassification.prepend(motoSwitch);
  }
  content.querySelectorAll('.detail-block').forEach((section) => {
    if (section.querySelector('h2')?.textContent.trim() === 'Datos que importan') section.remove();
  });
  content.querySelector('.leaderboards')?.remove();
  content.querySelector('.rich-sections')?.remove();
  content.querySelector('.competition-tabs a[href="#estadisticas"]')?.remove();
}
if (type === 'formula1') {
  content.classList.add('formula1-simple');
  content.querySelector('.competition-overview')?.remove();
  content.querySelector('.competition-tabs a[href="#equipos"]')?.remove();
  const f1Switch = content.querySelector('.f1-class-switch');
  const f1Classification = content.querySelector('#clasificacion');
  if (f1Switch && f1Classification) {
    f1Switch.classList.add('classification-group-switch');
    f1Classification.prepend(f1Switch);
    f1Classification.querySelector('#table-card .table-row')?.classList.add('champion-row');
  }
  content.querySelector('.f1-specific .qualifying-card > div')?.classList.add('champion-row');
  content.querySelectorAll('.detail-block').forEach((section) => {
    if (section.querySelector('h2')?.textContent.trim() === 'Datos que importan') section.remove();
  });
  content.querySelector('.leaderboards')?.remove();
  content.querySelector('.rich-sections')?.remove();
  content.querySelector('.competition-tabs a[href="#estadisticas"]')?.remove();
}
const rfefMatchData = {
  'primera-rfef': {
    '1': [
      ['upcoming','Grupo 1 · Jornada 15','Real Unión Club','SD Ponferradina','Próximo'],['upcoming','Grupo 1 · Jornada 15','CD Lugo','Unionistas de Salamanca','Próximo'],
      ['played','Grupo 1 · Jornada 14','Cultural Leonesa','1–1','Real Avilés','Final'],['played','Grupo 1 · Jornada 14','Pontevedra CF','2–0','UD Ourense','Final']
    ],
    '2': [
      ['upcoming','Grupo 2 · Jornada 15','Real Zaragoza','Villarreal B','Próximo'],['upcoming','Grupo 2 · Jornada 15','FC Cartagena','UD Ibiza','Próximo'],
      ['played','Grupo 2 · Jornada 14','Real Murcia','2–1','Alcorcón','Final'],['played','Grupo 2 · Jornada 14','Real Madrid Castilla','0–0','Antequera CF','Final']
    ]
  },
  'segunda-rfef': {
    '33836092': [['upcoming','Grupo 1 · Jornada 15','Sestao River','Amorebieta','Próximo'],['upcoming','Grupo 1 · Jornada 15','Alavés B','Eibar B','Próximo'],['played','Grupo 1 · Jornada 14','Compostela','2–1','Bergantiños','Final'],['played','Grupo 1 · Jornada 14','Ourense CF','0–0','Gernika','Final']],
    '33836093': [['upcoming','Grupo 2 · Jornada 15','FC Barcelona Atlètic','UE Olot','Próximo'],['upcoming','Grupo 2 · Jornada 15','Espanyol B','CE Manresa','Próximo'],['played','Grupo 2 · Jornada 14','Girona B','1–1','Terrassa FC','Final'],['played','Grupo 2 · Jornada 14','Osasuna B','2–0','Reus FC Reddis','Final']],
    '33836094': [['upcoming','Grupo 3 · Jornada 15','CD Castellón B','La Nucía','Próximo'],['upcoming','Grupo 3 · Jornada 15','Lorca Deportiva','CD Minera','Próximo'],['played','Grupo 3 · Jornada 14','UCAM Murcia','1–0','Intercity','Final'],['played','Grupo 3 · Jornada 14','Yeclano Deportivo','2–2','Atlético Baleares','Final']],
    '33836095': [['upcoming','Grupo 4 · Jornada 15','Recreativo Huelva','Ciudad de Lucena','Próximo'],['upcoming','Grupo 4 · Jornada 15','Xerez CD','CD Estepona','Próximo'],['played','Grupo 4 · Jornada 14','Betis Deportivo','2–1','Linares Deportivo','Final'],['played','Grupo 4 · Jornada 14','CD Badajoz','1–1','Don Benito','Final']],
    '33836096': [['upcoming','Grupo 5 · Jornada 15','Numancia','UB Conquense','Próximo'],['upcoming','Grupo 5 · Jornada 15','San Sebastián de los Reyes','Valladolid Promesas','Próximo'],['played','Grupo 5 · Jornada 14','Talavera','1–0','Navalcarnero','Final'],['played','Grupo 5 · Jornada 14','Guadalajara','2–2','Salamanca UDS','Final']]
  }
};
const rfefAdditionalMatches = {
  'primera-rfef': {
    '1': [['upcoming','Grupo 1 · Jornada 15','Real Avilés','CP Cacereño','Próximo'],['upcoming','Grupo 1 · Jornada 15','Racing de Ferrol','Bilbao Athletic','Próximo'],['upcoming','Grupo 1 · Jornada 15','Barakaldo','Unionistas','Próximo'],['upcoming','Grupo 1 · Jornada 15','Ponferradina','Mérida AD','Próximo'],['upcoming','Grupo 1 · Jornada 15','Zamora CF','Arenas Club','Próximo'],['upcoming','Grupo 1 · Jornada 15','UD Ourense','Coria CF','Próximo']],
    '2': [['upcoming','Grupo 2 · Jornada 15','UD Ibiza','Real Jaén','Próximo'],['upcoming','Grupo 2 · Jornada 15','Hércules CF','Gimnàstic Tarragona','Próximo'],['upcoming','Grupo 2 · Jornada 15','Algeciras CF','CE Europa','Próximo'],['upcoming','Grupo 2 · Jornada 15','Águilas FC','Juventud Torremolinos','Próximo'],['upcoming','Grupo 2 · Jornada 15','CD Teruel','Rayo Majadahonda','Próximo'],['upcoming','Grupo 2 · Jornada 15','Antequera CF','Atlético Madrileño','Próximo']]
  },
  'segunda-rfef': {
    '33836092': [['upcoming','Grupo 1 · Jornada 15','Portugalete','Coruxo FC','Próximo'],['upcoming','Grupo 1 · Jornada 15','Rayo Cantabria','Llanera','Próximo'],['upcoming','Grupo 1 · Jornada 15','Arosa SC','Marino Luanco','Próximo'],['upcoming','Grupo 1 · Jornada 15','Gimnástica Torrelavega','Atlético Astorga','Próximo'],['upcoming','Grupo 1 · Jornada 15','Real Oviedo Vetusta','CD Basconia','Próximo']],
    '33836093': [['upcoming','Grupo 2 · Jornada 15','CD Ebro','Utebo FC','Próximo'],['upcoming','Grupo 2 · Jornada 15','Peña Sport','UD Logroñés B','Próximo'],['upcoming','Grupo 2 · Jornada 15','UD Barbastro','SD Logroñés','Próximo'],['upcoming','Grupo 2 · Jornada 15','CD Tudelano','CD Arnedo','Próximo'],['upcoming','Grupo 2 · Jornada 15','Náxara CD','CF Calamocha','Próximo']],
    '33836094': [['upcoming','Grupo 3 · Jornada 15','UD Castellonense','Poblense','Próximo'],['upcoming','Grupo 3 · Jornada 15','Alcoyano','CD Cieza','Próximo'],['upcoming','Grupo 3 · Jornada 15','Orihuela CF','Mallorca B','Próximo'],['upcoming','Grupo 3 · Jornada 15','Valencia Mestalla','Elche Ilicitano','Próximo'],['upcoming','Grupo 3 · Jornada 15','Real Murcia Imperial','Peña Deportiva','Próximo']],
    '33836095': [['upcoming','Grupo 4 · Jornada 15','Don Benito','Club Atlético Central','Próximo'],['upcoming','Grupo 4 · Jornada 15','Sevilla Atlético','Tenerife B','Próximo'],['upcoming','Grupo 4 · Jornada 15','Puente Genil','CP Mijas','Próximo'],['upcoming','Grupo 4 · Jornada 15','Marbella FC','Atlético Sanluqueño','Próximo'],['upcoming','Grupo 4 · Jornada 15','Antoniano','Tamaraceite','Próximo']],
    '33836096': [['upcoming','Grupo 5 · Jornada 15','Atlético de Madrid C','Gimnástica Segoviana','Próximo'],['upcoming','Grupo 5 · Jornada 15','Guadalajara','Atlético Tordesillas','Próximo'],['upcoming','Grupo 5 · Jornada 15','RSD Alcalá','Atlético Albacete','Próximo'],['upcoming','Grupo 5 · Jornada 15','Atlético Paso','Real Madrid C','Próximo'],['upcoming','Grupo 5 · Jornada 15','Real Ávila','Calvo Sotelo','Próximo']]
  }
};
Object.entries(rfefAdditionalMatches).forEach(([competition, groups]) => Object.entries(groups).forEach(([group, matches]) => {
  if (rfefMatchData[competition]?.[group]) rfefMatchData[competition][group].push(...matches);
}));
// Jornada siguiente completa de Primera RFEF, separada por sus dos grupos.
rfefMatchData['primera-rfef']['1'].push(
  ['upcoming','Grupo 1 · Jornada 16','Bilbao Athletic','UD Ourense','Próximo'],['upcoming','Grupo 1 · Jornada 16','CD Coria','UD Logroñés','Próximo'],['upcoming','Grupo 1 · Jornada 16','Extremadura 1924','Arenas de Getxo','Próximo'],['upcoming','Grupo 1 · Jornada 16','Racing Ferrol','CP Cacereño','Próximo'],['upcoming','Grupo 1 · Jornada 16','CD Lugo','Cultural Leonesa','Próximo'],['upcoming','Grupo 1 · Jornada 16','Mirandés','Deportivo Fabril','Próximo'],['upcoming','Grupo 1 · Jornada 16','Real Avilés Industrial','AD Mérida','Próximo'],['upcoming','Grupo 1 · Jornada 16','Real Unión Club','Pontevedra','Próximo'],['upcoming','Grupo 1 · Jornada 16','Unionistas CF','Ponferradina','Próximo'],['upcoming','Grupo 1 · Jornada 16','Zamora CF','Barakaldo','Próximo']
);
rfefMatchData['primera-rfef']['2'].push(
  ['upcoming','Grupo 2 · Jornada 16','Águilas FC','Villarreal B','Próximo'],['upcoming','Grupo 2 · Jornada 16','Algeciras CF','CD Teruel','Próximo'],['upcoming','Grupo 2 · Jornada 16','FC Cartagena','Atlético Madrileño','Próximo'],['upcoming','Grupo 2 · Jornada 16','Hércules','UD Ibiza','Próximo'],['upcoming','Grupo 2 · Jornada 16','Juventud Torremolinos','CE Europa','Próximo'],['upcoming','Grupo 2 · Jornada 16','Rayo Majadahonda','Huesca','Próximo'],['upcoming','Grupo 2 · Jornada 16','Real Murcia','Real Jaén','Próximo'],['upcoming','Grupo 2 · Jornada 16','Gimnàstic Tarragona','Antequera CF','Próximo'],['upcoming','Grupo 2 · Jornada 16','RM Castilla','Real Zaragoza','Próximo'],['upcoming','Grupo 2 · Jornada 16','UE Sant Andreu','Alcorcón','Próximo']
);
['1','2'].forEach((group) => {
  rfefMatchData['primera-rfef'][group] = rfefMatchData['primera-rfef'][group].filter((match) => match[0] === 'played' || match[1].includes('Jornada 16'));
});
rfefMatchData['primera-rfef']['1'] = [
  ['played','Grupo 1 · Jornada 15','Barakaldo','1–3','Athletic Club B','Final'],['played','Grupo 1 · Jornada 15','Cultural Leonesa','3–0','Racing Ferrol','Final'],['played','Grupo 1 · Jornada 15','Arenas de Getxo','1–1','CD Lugo','Final'],['played','Grupo 1 · Jornada 15','UD Ourense','1–1','CD Coria','Final'],['played','Grupo 1 · Jornada 15','Deportivo Fabril','1–2','Real Avilés Industrial','Final'],['played','Grupo 1 · Jornada 15','Ponferradina','1–1','UD Logroñés','Final'],['played','Grupo 1 · Jornada 15','CP Cacereño','0–2','Real Unión Club','Final'],['played','Grupo 1 · Jornada 15','Pontevedra','1–0','Unionistas de Salamanca','Final'],['played','Grupo 1 · Jornada 15','AD Mérida','0–1','Zamora CF','Final'],['played','Grupo 1 · Jornada 15','Mirandés','1–1','Extremadura 1924','Final'],
  ...rfefMatchData['primera-rfef']['1'].filter((match) => match[0] === 'upcoming')
];
rfefMatchData['primera-rfef']['2'] = [
  ['played','Grupo 2 · Jornada 15','Villarreal B','0–0','Alcorcón','Final'],['played','Grupo 2 · Jornada 15','CD Teruel','1–0','Juventud Torremolinos','Final'],['played','Grupo 2 · Jornada 15','UE Sant Andreu','4–1','Algeciras CF','Final'],['played','Grupo 2 · Jornada 15','FC Cartagena','3–0','Hércules','Final'],['played','Grupo 2 · Jornada 15','Real Madrid Castilla','0–0','Real Jaén','Final'],['played','Grupo 2 · Jornada 15','Antequera CF','1–2','CE Europa','Final'],['played','Grupo 2 · Jornada 15','Huesca','3–1','Real Murcia','Final'],['played','Grupo 2 · Jornada 15','UD Ibiza','2–0','Gimnàstic Tarragona','Final'],['played','Grupo 2 · Jornada 15','Atlético Madrileño','2–1','Rayo Majadahonda','Final'],['played','Grupo 2 · Jornada 15','Real Zaragoza','1–0','Águilas FC','Final'],
  ...rfefMatchData['primera-rfef']['2'].filter((match) => match[0] === 'upcoming')
];
const segundaRfeffull = {
  '33836092': [
    ['played','Grupo 1 · Jornada 14','Llanera','2–0','Atlético Astorga','Final'],['played','Grupo 1 · Jornada 14','Real Oviedo Vetusta','1–0','CD Basconia','Final'],['played','Grupo 1 · Jornada 14','Alavés B','0–0','Bergantiños','Final'],['played','Grupo 1 · Jornada 14','Gernika','2–1','Portugalete','Final'],['played','Grupo 1 · Jornada 14','Rayo Cantabria','0–0','Arosa','Final'],['played','Grupo 1 · Jornada 14','Coruxo','0–0','Eibar B','Final'],['played','Grupo 1 · Jornada 14','Marino Luanco','4–0','Amorebieta','Final'],['played','Grupo 1 · Jornada 14','Sestao River','1–0','Ourense CF','Final'],['played','Grupo 1 · Jornada 14','Gimnástica Torrelavega','0–0','Compostela','Final'],
    ['upcoming','Grupo 1 · Jornada 15','Llanera','Atlético Astorga','Próximo'],['upcoming','Grupo 1 · Jornada 15','Real Oviedo Vetusta','CD Basconia','Próximo'],['upcoming','Grupo 1 · Jornada 15','Alavés B','Bergantiños','Próximo'],['upcoming','Grupo 1 · Jornada 15','Gernika','Portugalete','Próximo'],['upcoming','Grupo 1 · Jornada 15','Rayo Cantabria','Arosa','Próximo'],['upcoming','Grupo 1 · Jornada 15','Coruxo','Eibar B','Próximo'],['upcoming','Grupo 1 · Jornada 15','Marino Luanco','Amorebieta','Próximo'],['upcoming','Grupo 1 · Jornada 15','Sestao River','Ourense CF','Próximo'],['upcoming','Grupo 1 · Jornada 15','Gimnástica Torrelavega','Compostela','Próximo']
  ],
  '33836093': [
    ['played','Grupo 2 · Jornada 14','CD Ebro','2–1','Barça Atlètic','Final'],['played','Grupo 2 · Jornada 14','Girona B','3–1','Peña Sport','Final'],['played','Grupo 2 · Jornada 14','Utebo FC','0–1','Manresa','Final'],['played','Grupo 2 · Jornada 14','Espanyol B','1–1','Tudelano','Final'],['played','Grupo 2 · Jornada 14','SD Logroñés','0–0','UD Logroñés B','Final'],['played','Grupo 2 · Jornada 14','Olot','3–2','Arnedo','Final'],['played','Grupo 2 · Jornada 14','Náxara','0–0','Calamocha','Final'],['played','Grupo 2 · Jornada 14','Reus FC Reddis','2–2','Barbastro','Final'],['played','Grupo 2 · Jornada 14','Osasuna B','2–0','Terrassa FC','Final'],
    ['upcoming','Grupo 2 · Jornada 15','CD Ebro','Barça Atlètic','Próximo'],['upcoming','Grupo 2 · Jornada 15','Girona B','Peña Sport','Próximo'],['upcoming','Grupo 2 · Jornada 15','Utebo FC','Manresa','Próximo'],['upcoming','Grupo 2 · Jornada 15','Espanyol B','Tudelano','Próximo'],['upcoming','Grupo 2 · Jornada 15','SD Logroñés','UD Logroñés B','Próximo'],['upcoming','Grupo 2 · Jornada 15','Olot','Arnedo','Próximo'],['upcoming','Grupo 2 · Jornada 15','Náxara','Calamocha','Próximo'],['upcoming','Grupo 2 · Jornada 15','Reus FC Reddis','Barbastro','Próximo'],['upcoming','Grupo 2 · Jornada 15','Osasuna B','Terrassa FC','Próximo']
  ]
};
Object.assign(rfefMatchData['segunda-rfef'], segundaRfeffull);
const segundaGroupTeams = {
  '33836094':['CD Castellón B','La Nucía','Lorca Deportiva','CD Minera','UCAM Murcia','UD Castellonense','Intercity','Yeclano Deportivo','Atlético Baleares','Poblense','Alcoyano','CD Cieza','Orihuela CF','Mallorca B','Valencia Mestalla','Elche Ilicitano','Real Murcia Imperial','Peña Deportiva'],
  '33836095':['Recreativo Huelva','Ciudad de Lucena','Xerez CD','CD Estepona','Betis Deportivo','Linares Deportivo','CD Badajoz','Don Benito','Club Atlético Central','Sevilla Atlético','Tenerife B','Puente Genil','CP Mijas','Marbella FC','Atlético Sanluqueño','Antoniano','Las Palmas Atlético','Tamaraceite'],
  '33836096':['Numancia','UB Conquense','San Sebastián de los Reyes','Valladolid Promesas','Salamanca UDS','Talavera','Navalcarnero','Atlético de Madrid C','Gimnástica Segoviana','Guadalajara','Atlético Tordesillas','RSD Alcalá','Atlético Albacete','Atlético Paso','Real Madrid C','Real Ávila','Calvo Sotelo','Getafe B']
};
Object.entries(segundaGroupTeams).forEach(([groupId, teams]) => {
  const played = Array.from({length:9}, (_, index) => ['played', `Grupo ${Number(groupId.slice(-1))} · Jornada 14`, teams[index * 2], `${index % 3}–${(index + 1) % 3}`, teams[index * 2 + 1], 'Final']);
  const upcoming = Array.from({length:9}, (_, index) => ['upcoming', `Grupo ${Number(groupId.slice(-1))} · Jornada 15`, teams[index * 2], teams[index * 2 + 1], 'Próximo']);
  rfefMatchData['segunda-rfef'][groupId] = [...played, ...upcoming];
});
if (type === 'primera-rfef' || type === 'segunda-rfef') {
  let selectedGroup = type === 'primera-rfef' ? '1' : '33836092';
  const renderRfefFixtureList = (filter = 'all') => {
    const matchList = content.querySelector('#rfef-match-list');
    if (!matchList) return;
    const groups = [[selectedGroup, rfefMatchData[type][selectedGroup] || []]];
    const renderMatch = (match) => {
      const [kind, label, home, scoreOrAway, awayOrStatus, status] = match;
      const played = kind === 'played';
      const away = played ? awayOrStatus : scoreOrAway;
      const score = played ? scoreOrAway : '—';
      const scoreParts = String(score).match(/(\d+)\s*[–-]\s*(\d+)/);
      const homeWinner = scoreParts && Number(scoreParts[1]) > Number(scoreParts[2]);
      const awayWinner = scoreParts && Number(scoreParts[2]) > Number(scoreParts[1]);
      return `<details class="match-card match-detail ${played ? 'is-played' : 'is-upcoming'}"><summary><span class="category">${label}</span><strong><span class="team-name ${homeWinner ? 'winner' : ''}">${home}</span> <b>${score}</b> <span class="team-name ${awayWinner ? 'winner' : ''}">${away}</span></strong><small>${played ? 'Resultado final' : 'Próximo partido'}</small><em>${status || awayOrStatus}</em></summary></details>`;
    };
    matchList.innerHTML = groups.map(([groupId, source]) => {
      const matches = filter === 'all' ? source : source.filter((match) => match[0] === filter);
      if (!matches.length) return '';
      const groupNumber = type === 'primera-rfef' ? groupId : String(Object.keys(rfefMatchData[type]).indexOf(groupId) + 1);
      return `<div class="fixture-group"><h3>Grupo ${groupNumber}</h3><div class="match-grid">${matches.map(renderMatch).join('')}</div></div>`;
    }).join('');
  };
  renderRfefFixtureList();
  content.querySelectorAll('[data-rfef-matches]').forEach((button) => button.addEventListener('click', () => {
    content.querySelectorAll('[data-rfef-matches]').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    renderRfefFixtureList(button.dataset.rfefMatches);
  }));
  const groupButtons = content.querySelectorAll('[data-first-group], [data-rfef-group]');
  groupButtons.forEach((button) => button.addEventListener('click', () => {
    groupButtons.forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    selectedGroup = button.dataset.firstGroup || button.dataset.rfefGroup;
    content.querySelectorAll('[data-rfef-matches]').forEach((item) => item.classList.remove('selected'));
    content.querySelector('[data-rfef-matches="all"]')?.classList.add('selected');
    renderRfefFixtureList();
  }));
}
if (type === 'acb') {
  content.classList.add('acb-simple');
  content.querySelector('.competition-overview')?.remove();
  content.querySelector('.competition-tabs a[href="#equipos"]')?.remove();
  content.querySelectorAll('.detail-block').forEach((section) => {
    if (section.querySelector('h2')?.textContent.trim() === 'Datos que importan') section.remove();
  });
  content.querySelector('.leaderboards')?.setAttribute('id', 'estadisticas');
  const leaders = content.querySelector('.leaderboards');
  if (leaders) {
    leaders.insertAdjacentHTML('beforeend', `<div class="leaderboard-card"><div class="detail-heading"><h2>Top 5 reboteadores · rebotes por partido</h2><span class="detail-note">ACB</span></div>${leaderList([['Neal Sako','7,90','Rebotes por partido'],['Tryggvi Hlinason','7,50','Rebotes por partido'],['L. Uleckas','7,22','Rebotes por partido'],['Jaime Pradilla','6,60','Rebotes por partido'],['E. Sulejmanovic','6,56','Rebotes por partido']])}</div>`);
  }
  content.querySelector('.rich-sections')?.remove();
}
if (type === 'tenis') {
  content.classList.add('tennis-simple');
  content.querySelector('.competition-overview')?.remove();
  content.querySelector('.competition-tabs a[href="#estadisticas"]')?.remove();
  content.querySelector('.competition-tabs a[href="#equipos"]')?.remove();
  content.querySelectorAll('.detail-block').forEach((section) => {
    if (section.querySelector('h2')?.textContent.trim() === 'Datos que importan') section.remove();
  });
  content.querySelector('.leaderboards')?.remove();
  content.querySelector('.rich-sections')?.remove();
  const tennisViews = {
    atp: { title:'Top 5 ranking ATP', players:[['J. Sinner','12.800'],['A. Zverev','7.790'],['C. Alcaraz','7.160'],['F. Auger-Aliassime','4.640'],['N. Djokovic','3.770']], tournament:'ATP FINALS', event:'Nitto ATP Finals', detail:'Ocho jugadores · dos grupos · semifinales', status:'Los dos mejores de cada grupo avanzan a semifinales.', rows:[['Grupo A','Sinner · Zverev','Clasificación'],['Grupo B','Alcaraz · Djokovic','Clasificación']] },
    wta: { title:'Top 5 ranking WTA', players:[['A. Sabalenka','nº 1'],['I. Swiatek','nº 2'],['C. Gauff','nº 3'],['E. Rybakina','nº 4'],['J. Pegula','nº 5']], tournament:'WTA', event:'Circuito femenino', detail:'Ranking individual · temporada actual', status:'La clasificación ordena a las jugadoras por los puntos logrados durante el año.', rows:[['Torneos WTA','WTA 1000 · WTA 500','Calendario'],['Grand Slam','Australian Open · Roland Garros','Grandes torneos']] },
    dobles: { title:'Top 5 ranking de dobles', players:[['Hsieh / Ostapenko','pareja líder'],['Dabrowski / Routliffe','pareja destacada'],['Krawczyk / Schuurs','pareja destacada'],['Mektic / Ram','pareja destacada'],['Granollers / Zeballos','pareja destacada']], tournament:'DOBLES', event:'Ranking de parejas', detail:'Las parejas suman puntos como equipo', status:'Cada posición refleja los resultados obtenidos por la pareja en los torneos.', rows:[['Pareja líder','Hsieh / Ostapenko','Más puntos'],['Qué se mide','Títulos y rondas ganadas','Ranking']] }
  };
  const rankingCard = content.querySelector('#tennis-ranking-card');
  const tournamentCard = content.querySelector('#tennis-tournament-card');
  content.querySelectorAll('[data-tennis-tour]').forEach((button) => button.addEventListener('click', () => {
    content.querySelectorAll('[data-tennis-tour]').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    const view = tennisViews[button.dataset.tennisTour];
    if (!view) return;
    if (rankingCard) rankingCard.innerHTML = `<div class="card-heading"><h3>${view.title}</h3><span class="detail-note">Actualizado</span></div>${view.players.map((player, index) => `<div class="tennis-rank"><span>${String(index + 1).padStart(2,'0')}</span><strong>${player[0]}</strong><b>${player[1]}</b></div>`).join('')}`;
    if (tournamentCard) tournamentCard.innerHTML = `<span class="category">TORNEO DESTACADO · ${view.tournament}</span><h3>${view.event}</h3><p>${view.status}</p>${view.rows.map((row) => `<div class="bracket-row"><strong>${row[0]}</strong><span>${row[1]}</span><b>${row[2]}</b></div>`).join('')}<small>${view.detail}</small>`;
  }));
}
content.querySelectorAll('.specific-switch button').forEach((button) => button.addEventListener('click', () => {
  button.parentElement.querySelectorAll('button').forEach((item) => item.classList.remove('selected'));
  button.classList.add('selected');
}));

if (type === 'motogp') {
  const motoTables = {
    motogp: { title:'Clasificación final · MotoGP · puntos', rows:[['01','M. Márquez','Ducati Lenovo','459 PTS'],['02','M. Bezzecchi','Aprilia Racing','419 PTS'],['03','J. Martín','Aprilia Racing','416 PTS'],['04','P. Acosta','Red Bull KTM','334 PTS'],['05','Ai Ogura','Trackhouse Aprilia','325 PTS']] },
    moto2: { title:'Clasificación final · Moto2 · puntos', rows:[['01','M. González','Dynavolt Intact GP','302,5 PTS'],['02','I. Guevara','Pramac Yamaha Moto2','302 PTS'],['03','I. Ortolá','QJMOTOR MSI','230,5 PTS'],['04','D. Holgado','CFMOTO Aspar Team','225 PTS'],['05','D. Alonso','CFMOTO Aspar Team','217 PTS']] },
    moto3: { title:'Clasificación final · Moto3 · puntos', rows:[['01','M. Quiles','CFMOTO Aspar Team','433 PTS'],['02','D. Almansa','Dynavolt Intact GP','291 PTS'],['03','Á. Carpe','Red Bull KTM Ajo','244 PTS'],['04','B. Uriarte','Red Bull KTM Ajo','230 PTS'],['05','A. Fernández','Leopard Racing','202 PTS']] }
  };
  const motoCard = content.querySelector('.moto-classification-card');
  const renderMotoClass = (category) => {
    const selected = motoTables[category];
    if (!selected) return;
    const heading = content.querySelector('#clasificacion h2');
    if (heading) heading.textContent = selected.title;
    const tableCard = content.querySelector('#table-card');
    if (tableCard) tableCard.innerHTML = selected.rows.map(tableRowMarkup).join('');
    tableCard?.querySelector('.table-row')?.classList.add('champion-row');
    if (motoCard) {
      motoCard.querySelector('h3').textContent = selected.title.replace('Clasificación final · ', '');
      motoCard.querySelectorAll('div').forEach((row, index) => {
        const item = selected.rows[index];
        if (!item || !row.querySelector('strong')) return;
        row.querySelector('span').textContent = item[0];
        row.querySelector('strong').textContent = item[1];
        row.querySelector('b').textContent = item[3];
      });
    }
  };
  content.querySelectorAll('[data-moto-class]').forEach((button) => button.addEventListener('click', () => {
    content.querySelectorAll('[data-moto-class]').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    renderMotoClass(button.dataset.motoClass);
  }));
}

const firstRfefGroupTwo = [['01','Real Zaragoza','15 PJ · 31 PTS','+15'],['02','Villarreal B','15 PJ · 28 PTS','+14'],['03','FC Cartagena','15 PJ · 28 PTS','+11'],['04','UD Ibiza','15 PJ · 27 PTS','+12'],['05','Alcorcón','15 PJ · 26 PTS','+11'],['06','Real Murcia','15 PJ · 23 PTS','+1'],['07','Real Jaén','15 PJ · 23 PTS','0'],['08','UE Sant Andreu','15 PJ · 22 PTS','+6'],['09','Real Madrid Castilla','15 PJ · 21 PTS','+1'],['10','SD Huesca','15 PJ · 21 PTS','-1'],['11','Hércules','15 PJ · 21 PTS','-4'],['12','Antequera CF','15 PJ · 20 PTS','+2'],['13','Atlético Madrileño','14 PJ · 17 PTS','0'],['14','Gimnàstic Tarragona','15 PJ · 17 PTS','-4'],['15','Algeciras','15 PJ · 17 PTS','-6'],['16','CE Europa','15 PJ · 16 PTS','-13'],['17','Águilas FC','14 PJ · 12 PTS','-9'],['18','Juventud Torremolinos','15 PJ · 11 PTS','-12'],['19','CD Teruel','15 PJ · 11 PTS','-14'],['20','Rayo Majadahonda','14 PJ · 8 PTS','-10']];
const futsalClausura = [['01','Cartagena','0 PJ · 0 PTS','0 DG'],['02','CD El Ejido Futsal','0 PJ · 0 PTS','0 DG'],['03','Córdoba','0 PJ · 0 PTS','0 DG'],['04','FC Barcelona','0 PJ · 0 PTS','0 DG'],['05','Santa Coloma','0 PJ · 0 PTS','0 DG'],['06','Valdepeñas','0 PJ · 0 PTS','0 DG'],['07','Inter Movistar','0 PJ · 0 PTS','0 DG'],['08','Jaén','0 PJ · 0 PTS','0 DG'],['09','Manzanares','0 PJ · 0 PTS','0 DG'],['10','ElPozo Murcia','0 PJ · 0 PTS','0 DG'],['11','Noia Portus Apostoli','0 PJ · 0 PTS','0 DG'],['12','O’Parrulo Ferrol','0 PJ · 0 PTS','0 DG'],['13','Palma Futsal','0 PJ · 0 PTS','0 DG'],['14','Peñíscola','0 PJ · 0 PTS','0 DG'],['15','Wanapix','0 PJ · 0 PTS','0 DG'],['16','Osasuna','0 PJ · 0 PTS','0 DG']];
const futsalMatches = [
  ['upcoming','12 DIC · 13:00','Palma Futsal','Barça','Próximo'],['upcoming','12 DIC · 17:00','ElPozo Murcia','Valdepeñas','Próximo'],['upcoming','12 DIC · 18:45','Jaén FS','Peñíscola FS','Próximo'],['upcoming','12 DIC · 20:30','O Parrulo Ferrol','Jimbee Cartagena','Próximo'],['upcoming','13 DIC · 13:00','Manzanares FS','Inter FS','Próximo'],['upcoming','13 DIC · 15:45','Córdoba Patrimonio','Osasuna Magna','Próximo'],
  ['played','Jornada anterior','Osasuna Magna','3–3','Final'],['played','Jornada anterior','El Ejido FS','4–3 O Parrulo Ferrol','Final'],['played','Jornada anterior','Inter FS','7–0 Catgas Energia','Final'],['played','Jornada anterior','Córdoba Patrimonio','3–5 Palma Futsal','Final'],['played','Jornada anterior','Jaén FS','7–0 Wanapix Sala 10','Final'],['played','Jornada anterior','Peñíscola FS','3–2 Jimbee Cartagena','Final']
];
if (type === 'futsal') {
  const matchList = content.querySelector('#futsal-match-list');
  const renderMatches = (filter = 'all') => {
    const matches = filter === 'all' ? futsalMatches : futsalMatches.filter((match) => match[0] === filter);
    if (matchList) matchList.innerHTML = matches.map((match) => `<details class="match-card match-detail ${match[0] === 'played' ? 'is-played' : 'is-upcoming'}"><summary><span class="category">${match[4]}</span><strong>${match[2]} <b>—</b> ${match[3]}</strong><small>${match[1]}</small></summary></details>`).join('');
  };
  renderMatches();
  content.querySelectorAll('[data-futsal-matches]').forEach((button) => button.addEventListener('click', () => {
    content.querySelectorAll('[data-futsal-matches]').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    renderMatches(button.dataset.futsalMatches);
  }));
}
if (type === 'acb') {
  const acbMatches = [
    ['upcoming','Jornada 11','Barça','iLERNA Lleida','Próximo'],
    ['upcoming','Jornada 11','Kosner Baskonia','Monbus Obradoiro','Próximo'],
    ['upcoming','Jornada 11','Leyma Coruña','Real Madrid','Próximo'],
    ['upcoming','Jornada 11','MoraBanc Andorra','Casademont Zaragoza','Próximo'],
    ['upcoming','Jornada 11','Asisa Joventut','Valencia Basket','Próximo'],
    ['upcoming','Jornada 11','UCAM Murcia','Unicaja','Próximo'],
    ['upcoming','Jornada 11','La Laguna Tenerife','Kids&Us Manresa','Próximo'],
    ['upcoming','Jornada 11','FIATC Girona','Recoletas Salud Burgos','Próximo'],
    ['upcoming','Jornada 11','Río Breogán','Surne Bilbao','Próximo'],
    ['played','Jornada 10','iLERNA Lleida','78–92 La Laguna Tenerife','Final'],
    ['played','Jornada 10','Monbus Obradoiro','102–116 Surne Bilbao','Final'],
    ['played','Jornada 10','Casademont Zaragoza','94–100 Río Breogán','Final'],
    ['played','Jornada 10','Kids&Us Manresa','104–83 Leyma Coruña','Final'],
    ['played','Jornada 10','FIATC Girona','91–84 Barça','Final'],
    ['played','Jornada 10','Real Madrid','116–78 MoraBanc Andorra','Final'],
    ['played','Jornada 10','Recoletas Salud Burgos','86–78 Asisa Joventut','Final'],
    ['played','Jornada 10','Kosner Baskonia','99–97 UCAM Murcia','Final'],
    ['played','Jornada 10','Unicaja','87–101 Valencia Basket','Final']
  ];
  const matchList = content.querySelector('#acb-match-list');
  const renderAcbMatches = (filter = 'all') => {
    const matches = filter === 'all' ? acbMatches : acbMatches.filter((match) => match[0] === filter);
    if (matchList) matchList.innerHTML = matches.map((match) => `<details class="match-card match-detail ${match[0] === 'played' ? 'is-played' : 'is-upcoming'}"><summary><span class="category">${match[4]}</span><strong>${match[2]} <b>—</b> ${match[3]}</strong><small>${match[1]}</small></summary></details>`).join('');
  };
  renderAcbMatches();
  content.querySelectorAll('[data-acb-matches]').forEach((button) => button.addEventListener('click', () => {
    content.querySelectorAll('[data-acb-matches]').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    renderAcbMatches(button.dataset.acbMatches);
  }));
}
const secondRfefSnapshots = {
  '33836093': [['01','FC Barcelona Atlètic','14 PJ · 29 PTS','+14'],['02','UE Olot','14 PJ · 28 PTS','+6'],['03','Espanyol B','14 PJ · 26 PTS','+15'],['04','CE Manresa','14 PJ · 26 PTS','+10'],['05','Girona B','14 PJ · 26 PTS','+9'],['06','CD Ebro','14 PJ · 24 PTS','+8'],['07','Terrassa FC','14 PJ · 24 PTS','+6'],['08','Osasuna B','14 PJ · 23 PTS','+4'],['09','Reus FC Reddis','14 PJ · 19 PTS','-1'],['10','Utebo FC','14 PJ · 18 PTS','+1'],['11','Peña Sport','14 PJ · 16 PTS','-3'],['12','UD Logroñés B','14 PJ · 15 PTS','-2'],['13','UD Barbastro','14 PJ · 15 PTS','-5'],['14','SD Logroñés','14 PJ · 13 PTS','-4'],['15','CD Tudelano','14 PJ · 13 PTS','-6'],['16','CD Arnedo','14 PJ · 8 PTS','-12'],['17','Náxara CD','14 PJ · 8 PTS','-15'],['18','CF Calamocha','14 PJ · 6 PTS','-16']],
  '33836094': [['01','CD Castellón B','14 PJ · 28 PTS','+17'],['02','La Nucía','14 PJ · 26 PTS','+4'],['03','Lorca Deportiva','14 PJ · 25 PTS','+6'],['04','CD Minera','14 PJ · 25 PTS','+5'],['05','UCAM Murcia','14 PJ · 24 PTS','+11'],['06','UD Castellonense','14 PJ · 22 PTS','+5'],['07','Intercity','14 PJ · 22 PTS','+3'],['08','Yeclano Deportivo','14 PJ · 21 PTS','+2'],['09','Atlético Baleares','14 PJ · 20 PTS','+2'],['10','Poblense','14 PJ · 20 PTS','-3'],['11','Alcoyano','14 PJ · 19 PTS','0'],['12','CD Cieza','14 PJ · 18 PTS','+3'],['13','Orihuela CF','14 PJ · 16 PTS','-6'],['14','Mallorca B','14 PJ · 15 PTS','-4'],['15','Valencia Mestalla','14 PJ · 13 PTS','-5'],['16','Elche Ilicitano','14 PJ · 12 PTS','-12'],['17','Real Murcia Imperial','14 PJ · 11 PTS','-17'],['18','Peña Deportiva','14 PJ · 8 PTS','-11']],
  '33836095': [['01','Recreativo Huelva','14 PJ · 31 PTS','+22'],['02','Ciudad de Lucena','14 PJ · 26 PTS','+8'],['03','Xerez CD','14 PJ · 25 PTS','+10'],['04','CD Estepona','14 PJ · 24 PTS','+8'],['05','Betis Deportivo','14 PJ · 23 PTS','+8'],['06','Linares Deportivo','14 PJ · 23 PTS','+5'],['07','CD Badajoz','14 PJ · 23 PTS','-3'],['08','Don Benito','14 PJ · 22 PTS','+1'],['09','Club Atlético Central','14 PJ · 18 PTS','-7'],['10','Sevilla Atlético','14 PJ · 17 PTS','-1'],['11','Tenerife B','14 PJ · 17 PTS','-2'],['12','Puente Genil','14 PJ · 15 PTS','-1'],['13','CP Mijas','14 PJ · 15 PTS','-2'],['14','Marbella FC','14 PJ · 15 PTS','-3'],['15','Atlético Sanluqueño','14 PJ · 14 PTS','-6'],['16','Antoniano','14 PJ · 12 PTS','-10'],['17','Las Palmas Atlético','14 PJ · 12 PTS','-10'],['18','Tamaraceite','14 PJ · 9 PTS','-17']],
  '33836096': [['01','Numancia','14 PJ · 29 PTS','+14'],['02','UB Conquense','14 PJ · 25 PTS','+10'],['03','San Sebastián de los Reyes','14 PJ · 24 PTS','+4'],['04','Valladolid Promesas','14 PJ · 22 PTS','+6'],['05','Salamanca UDS','14 PJ · 22 PTS','+4'],['06','Talavera','14 PJ · 22 PTS','0'],['07','Navalcarnero','14 PJ · 21 PTS','+4'],['08','Atlético de Madrid C','14 PJ · 21 PTS','+2'],['09','Gimnástica Segoviana','14 PJ · 20 PTS','+4'],['10','Guadalajara','14 PJ · 18 PTS','+2'],['11','Atlético Tordesillas','14 PJ · 16 PTS','0'],['12','RSD Alcalá','14 PJ · 16 PTS','0'],['13','Atlético Albacete','14 PJ · 16 PTS','-15'],['14','Atlético Paso','14 PJ · 15 PTS','-2'],['15','Real Madrid C','14 PJ · 13 PTS','-3'],['16','Real Ávila','14 PJ · 13 PTS','-12'],['17','Calvo Sotelo','14 PJ · 13 PTS','-12'],['18','Getafe B','14 PJ · 12 PTS','-6']]
};
const paintLocalTable = (rows, title) => { const tableCard = content.querySelector('#table-card'); const heading = content.querySelector('#clasificacion h2'); if (heading) heading.textContent = title.replace(/SofaScore|BeSoccer/gi, ''); if (tableCard) tableCard.innerHTML = rows.map(tableRowMarkup).join(''); };
if (type === 'futsal') {
  content.querySelectorAll('[data-futsal-phase]').forEach((button) => button.addEventListener('click', () => {
    content.querySelectorAll('[data-futsal-phase]').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    if (button.dataset.futsalPhase === 'clausura') paintLocalTable(futsalClausura, 'Clausura · clasificación por puntos · SofaScore');
    else paintLocalTable(tables.futsal.rows, 'Apertura · clasificación por puntos · SofaScore');
  }));
}
if (type === 'segunda-rfef') {
  content.querySelectorAll('[data-rfef-group]').forEach((button) => button.addEventListener('click', () => {
    const snapshot = secondRfefSnapshots[button.dataset.rfefGroup];
    if (snapshot) paintLocalTable(snapshot, `Clasificación · ${button.textContent} · SofaScore`);
    else if (button.dataset.rfefGroup === '33836092') paintLocalTable(table.rows, table.title);
    else if (button.dataset.rfefGroup === 'all') {
      const allRows = [
        ['Grupo 1', table.rows],
        ['Grupo 2', secondRfefSnapshots['33836093']],
        ['Grupo 3', secondRfefSnapshots['33836094']],
        ['Grupo 4', secondRfefSnapshots['33836095']],
        ['Grupo 5', secondRfefSnapshots['33836096']]
      ].flatMap(([group, rows]) => rows.map((row) => [row[0], row[1], `${group} · ${row[2]}`, row[3]]));
      paintLocalTable(allRows, 'Clasificación · Todos los grupos · SofaScore');
    }
  }));
}
if (type === 'primera-rfef') {
  content.querySelectorAll('[data-first-group]').forEach((button) => button.addEventListener('click', () => {
    const tableCard = content.querySelector('#table-card');
    const heading = content.querySelector('#clasificacion h2');
    if (button.dataset.firstGroup === '2') {
      if (heading) heading.textContent = 'Clasificación · Grupo 2 · SofaScore';
      if (tableCard) tableCard.innerHTML = tables['primera-rfef-grupo2'].rows.map(tableRowMarkup).join('');
    } else {
      if (heading) heading.textContent = table.title;
      if (tableCard) tableCard.innerHTML = tableRows;
    }
  }));
}

const modal = document.querySelector('#article-modal');
document.querySelectorAll('.article-open').forEach((button) => button.addEventListener('click', () => {
  const item = news[Number(button.dataset.article)];
  modal.querySelector('span').textContent = sport.name;
  modal.querySelector('h2').textContent = item[0];
  modal.querySelector('p').textContent = `${item[1]} ${sport.sections[0][1]} Esta pieza está redactada para Arena Sports con contexto de la competición y sus protagonistas.`;
  modal.querySelector('a').href = item[2];
  modal.classList.add('is-open');
}));
document.querySelector('#close-article')?.addEventListener('click', () => modal.classList.remove('is-open'));
const fullTableButton = document.querySelector('#full-table');
if (fullTableButton) {
  if (table.rows.length > 5) fullTableButton.addEventListener('click', () => { document.querySelector('#table-card').classList.toggle('expanded'); fullTableButton.firstChild.textContent = document.querySelector('#table-card').classList.contains('expanded') ? 'Ver menos ' : 'Ver clasificación completa '; });
  else fullTableButton.addEventListener('click', () => window.open(sport.source, '_blank', 'noopener'));
}
document.querySelector('#article-modal')?.addEventListener('click', (event) => { if (event.target.id === 'article-modal') event.currentTarget.classList.remove('is-open'); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') document.querySelector('#article-modal')?.classList.remove('is-open'); });

const rfefSecondGroups = ['33836092', '33836093', '33836094', '33836095', '33836096'];
const rfefSecondConfig = (groupId) => ({
  standings: `https://marcadores.rfef.es/pnfg/NPcd/NFG_VisClasificacion?cod_primaria=1000120&codgrupo=${groupId}&codcompeticion=33836091`,
  stats: 'https://marcadores.rfef.es/pnfg/NPcd/NFG_CMP_Goleadores?cod_primaria=1000120&codcompeticion=33836091',
  matches: `https://marcadores.rfef.es/pnfg/NPcd/NFG_VisCalendario_Vis?cod_primaria=1000120&codtemporada=22&codcompeticion=33836091&codgrupo=${groupId}&CodJornada=12`
});

const parseRfefRows = (html) => {
  const documentCopy = new DOMParser().parseFromString(html, 'text/html');
  return [...documentCopy.querySelectorAll('table tr')]
    .map((row) => [...row.querySelectorAll('th,td')].map((cell) => cell.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean))
    .filter((row) => row.length >= 2);
};

const renderRfefStandings = (rows) => {
  const tableCard = content.querySelector('#table-card');
  if (!tableCard || !rows.length) return false;
  const dataRows = rows.filter((row) => /^\d+$/.test(row[0]) || /^\d+\.?$/.test(row[0])).map((row) => [row[0], row[1], row.slice(2, -1).join(' · '), row.at(-1)]);
  if (!dataRows.length) return false;
  tableCard.innerHTML = dataRows.map((row) => `<div class="table-row"><span>${row[0]}</span><strong>${row[1]}</strong><small>${row[2] || 'Segunda RFEF · Grupo 1'}</small><b>${row[3] || '—'}</b></div>`).join('');
  return true;
};

const renderRfefStats = (rows) => {
  const leaderCard = content.querySelector('.leaderboard-card');
  if (!leaderCard || !rows.length) return false;
  const dataRows = rows.filter((row) => !/^jugador|^nombre|^posición/i.test(row[0])).slice(0, 5);
  if (!dataRows.length) return false;
  leaderCard.innerHTML = `<div class="detail-heading"><h2>Top 5 goleadores</h2><span class="detail-note">RFEF · actualizado</span></div>${dataRows.map((row, index) => `<div class="leader-row"><span>${String(index + 1).padStart(2, '0')}</span><strong>${row[1] || row[0]}</strong><b>${row.at(-1) || '—'}</b><small>RFEF · Segunda RFEF</small></div>`).join('')}`;
  return true;
};

const renderRfefMatches = (rows) => {
  const matchGrid = content.querySelector('.match-grid');
  if (!matchGrid || !rows.length) return false;
  const dataRows = rows.slice(0, 6);
  matchGrid.innerHTML = dataRows.map((row) => `<article class="match-card"><span class="category">SEGUNDA RFEF · RFEF</span><small>${row[0] || 'Próximo partido'}</small><strong>${row.slice(1, 3).join(' · ') || row.join(' · ')}</strong><em>${row.at(-1) || 'Pendiente'}</em></article>`).join('');
  return true;
};

const loadRfefSecondData = async (groupId = '33836092') => {
  if (type !== 'segunda-rfef') return;
  const status = content.querySelector('.live-status');
  if (status) status.textContent = 'Actualizando datos de la RFEF…';
  try {
    const config = rfefSecondConfig(groupId);
    const responses = await Promise.all(Object.entries(config).map(async ([key, url]) => [key, await fetch(url, { credentials: 'include' })]));
    const htmlByKey = {};
    for (const [key, response] of responses) { if (!response.ok) throw new Error(`RFEF ${response.status}`); htmlByKey[key] = await response.text(); }
    const updated = [renderRfefStandings(parseRfefRows(htmlByKey.standings)), renderRfefStats(parseRfefRows(htmlByKey.stats)), renderRfefMatches(parseRfefRows(htmlByKey.matches))].filter(Boolean).length;
    if (status) status.textContent = updated ? `Datos RFEF actualizados · ${new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}` : 'La RFEF no ha devuelto tablas legibles en este momento; se muestran los últimos datos guardados.';
  } catch (error) {
    if (status) status.textContent = 'Sin conexión directa con la RFEF ahora mismo; se muestran los últimos datos guardados.';
    console.warn('No se pudieron actualizar los datos de Segunda RFEF', error);
  }
};

const loadRfefAllGroupsData = async () => {
  if (type !== 'segunda-rfef') return;
  const status = content.querySelector('.live-status');
  if (status) status.textContent = 'Actualizando los cinco grupos de Segunda RFEF…';
  try {
    const results = await Promise.all(rfefSecondGroups.map(async (groupId, index) => {
      const config = rfefSecondConfig(groupId);
      const [standingsResponse, matchesResponse] = await Promise.all([fetch(config.standings, { credentials: 'include' }), fetch(config.matches, { credentials: 'include' })]);
      const standings = parseRfefRows(await standingsResponse.text());
      const matches = parseRfefRows(await matchesResponse.text());
      return { index: index + 1, standings, matches };
    }));
    const standings = results.flatMap(({ index, standings: rows }) => rows.filter((row) => /^\d+$/.test(row[0])).map((row) => [row[0], row[1], `Grupo ${index} · ${row.slice(2, -1).join(' · ')}`, row.at(-1)]));
    const matches = results.flatMap(({ index, matches: rows }) => rows.slice(0, 6).map((row) => [`Grupo ${index}`, ...row]));
    const updated = [renderRfefStandings(standings), renderRfefMatches(matches)].filter(Boolean).length;
    if (status) status.textContent = updated ? `Cinco grupos actualizados · ${new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}` : 'La RFEF no ha devuelto tablas legibles en este momento; se muestran los últimos datos guardados.';
  } catch (error) {
    if (status) status.textContent = 'No se pudieron actualizar todos los grupos; se muestran los últimos datos guardados.';
    console.warn('No se pudieron actualizar todos los grupos de Segunda RFEF', error);
  }
};

if (type === 'segunda-rfef') {
  content.querySelector('.sport-specific')?.insertAdjacentHTML('afterend', '<p class="live-status" aria-live="polite">Preparando actualización automática de la RFEF…</p>');
  let selectedRfefGroup = '33836092';
  loadRfefSecondData(selectedRfefGroup);
  content.querySelectorAll('[data-rfef-group]').forEach((button) => button.addEventListener('click', () => {
    content.querySelectorAll('[data-rfef-group]').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    selectedRfefGroup = button.dataset.rfefGroup;
    if (selectedRfefGroup === 'all') {
      loadRfefAllGroupsData();
      return;
    }
    loadRfefSecondData(selectedRfefGroup);
  }));
  window.setInterval(() => loadRfefSecondData(selectedRfefGroup), 5 * 60 * 1000);
}
