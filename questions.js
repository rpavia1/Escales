window.questions = [
  // =========================================================================
  // NIVELL NOVELL (8 exercicis)
  // =========================================================================
  {
    id: 1,
    level: "novell",
    category: "Escala numèrica",
    question:
      "En el plànol del teu institut l'escala és 1:5.000. A quants metres de la realitat equival 1 cm en aquest plànol?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "m",
    correctAnswer: "50",
    explanation:
      "L'escala 1:5.000 indica que 1 cm del plànol equival a 5.000 cm reals. Per passar de centímetres a metres dividim entre 100 (traiem 2 zeros): 5.000 ÷ 100 = 50 m.",
  },
  {
    id: 2,
    level: "novell",
    category: "Escala numèrica",
    question:
      "Mires un mapa de carreteres de Catalunya amb una escala d'1:200.000. Quants quilòmetres reals representa 1 cm del mapa?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "km",
    correctAnswer: "2",
    explanation:
      "A l'escala 1:200.000, cada 1 cm del mapa són 200.000 cm reals. Per passar de cm a km dividim entre 100.000 (traiem 5 zeros): 200.000 ÷ 100.000 = 2 km.",
  },
  {
    id: 3,
    level: "novell",
    category: "Escala gràfica",
    question:
      "Observa aquesta escala gràfica d'un mapa comarcal, on cada segment fa 1 cm. Si la distància entre dos pobles al mapa ocupa exactament 3 segments, quants quilòmetres els separen a la realitat?",
    graphicData: {
      segments: 4,
      stepValue: 10,
      unit: "km",
    },
    inputType: "number",
    options: null,
    unit: "km",
    correctAnswer: "30",
    explanation:
      "Cada segment de l'escala gràfica equival a 10 km. Com que la distància ocupa 3 segments sencers, multipliquem: 3 × 10 km = 30 km.",
  },
  {
    id: 4,
    level: "novell",
    category: "Escala gràfica",
    question:
      "En el plànol d'un parc natural, l'escala gràfica té 5 segments de 100 m cadascun. Si el camí des de l'entrada fins al llac mesura 4 segments al plànol, quants metres hauràs de caminar?",
    graphicData: {
      segments: 5,
      stepValue: 100,
      unit: "m",
    },
    inputType: "number",
    options: null,
    unit: "m",
    correctAnswer: "400",
    explanation:
      "Cada segment representa 100 m reals. Si el camí mesura 4 segments, multipliquem: 4 × 100 m = 400 m.",
  },
  {
    id: 5,
    level: "novell",
    category: "Escala numèrica",
    question:
      "En un plànol del teu barri a escala 1:10.000, la distància de casa teva a la biblioteca mesura 4 cm. Quants metres hi ha a la realitat?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "m",
    correctAnswer: "400",
    explanation:
      "Primer passem l'escala a metres dividint entre 100: 10.000 cm = 100 m (1 cm = 100 m). Després multipliquem pels 4 cm del plànol: 4 × 100 m = 400 m.",
  },
  {
    id: 6,
    level: "novell",
    category: "Escala numèrica",
    question:
      "En un mapa de la península Ibèrica a escala 1:1.000.000, mesures amb el regle 6 cm en línia recta entre dues ciutats. Quants quilòmetres les separen a la realitat?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "km",
    correctAnswer: "60",
    explanation:
      "A l'escala 1:1.000.000, 1 cm equival a 10 km (traiem 5 zeros a 1.000.000). Multipliquem pels 6 cm mesurats: 6 × 10 km = 60 km.",
  },
  {
    id: 7,
    level: "novell",
    category: "Escala numèrica",
    question:
      "Què significa exactament que un mapa tingui una escala numèrica d'1:500.000?",
    graphicData: null,
    inputType: "choice",
    options: [
      "1 cm al mapa equival a 50 km reals",
      "1 cm al mapa equival a 5 km reals",
      "1 cm al mapa equival a 500 m reals",
      "1 m al mapa equival a 500 km reals",
    ],
    unit: "",
    correctAnswer: "1 cm al mapa equival a 5 km reals",
    explanation:
      "L'escala 1:500.000 indica que 1 cm al mapa són 500.000 cm a la realitat. Si dividim entre 100.000 (traiem 5 zeros) per passar a quilòmetres, obtenim 5 km.",
  },
  {
    id: 8,
    level: "novell",
    category: "Escala numèrica",
    question:
      "Estàs preparant una excursió en bicicleta amb un mapa d'escala 1:50.000. Si la ruta mesura 8 cm al mapa, quants quilòmetres pedalaràs en total?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "km",
    correctAnswer: "4",
    explanation:
      "Multipliquem 8 cm × 50.000 = 400.000 cm reals. Per passar-ho a quilòmetres dividim entre 100.000 (traiem 5 zeros): 400.000 ÷ 100.000 = 4 km.",
  },

  // =========================================================================
  // NIVELL INTERMEDI (8 exercicis)
  // =========================================================================
  {
    id: 9,
    level: "intermedi",
    category: "Escala numèrica",
    question:
      "En un mapa a escala 1:200.000, la distància en línia recta entre Girona i un poble costaner és de 3,5 cm. Quants quilòmetres hi ha a la realitat?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "km",
    correctAnswer: "7",
    explanation:
      "A l'escala 1:200.000, 1 cm equival a 2 km (200.000 ÷ 100.000). Multipliquem 3,5 cm × 2 km = 7 km.",
  },
  {
    id: 10,
    level: "intermedi",
    category: "Escala numèrica",
    question:
      "Un mapa turístic de les Illes Balears té una escala d'1:500.000. Si dues platges es troben a 2,5 cm l'una de l'altra al mapa, quants quilòmetres les separen a la realitat?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "km",
    correctAnswer: "12,5",
    explanation:
      "L'escala 1:500.000 vol dir que 1 cm = 5 km. Ara multipliquem la mesura del mapa per 5: 2,5 × 5 = 12,5 km.",
  },
  {
    id: 11,
    level: "intermedi",
    category: "Escala numèrica",
    question:
      "En un plànol urbà d'escala 1:25.000, una avinguda mesura 4,4 cm de llargada. Quants metres fa aquesta avinguda a la realitat?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "m",
    correctAnswer: "1100",
    explanation:
      "Primer convertim 25.000 cm a metres dividint entre 100: 1 cm = 250 m. Després multipliquem per la longitud al plànol: 4,4 × 250 m = 1.100 m.",
  },
  {
    id: 12,
    level: "intermedi",
    category: "Escala numèrica",
    question:
      "La distància real entre Tarragona i Lleida en línia recta és d'uns 75 km. Si les dibuixes en un mapa d'escala 1:1.500.000, quants centímetres les separaran al mapa?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "cm",
    correctAnswer: "5",
    explanation:
      "A l'escala 1:1.500.000, 1 cm equival a 15 km (traiem 5 zeros). Dividim la distància real entre els km que representa 1 cm: 75 ÷ 15 = 5 cm.",
  },
  {
    id: 13,
    level: "intermedi",
    category: "Escala numèrica",
    question:
      "Dos cims dels Pirineus estan separats per 14 km a la realitat. Quants centímetres mesurarà aquesta distància en un mapa excursionista d'escala 1:400.000?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "cm",
    correctAnswer: "3,5",
    explanation:
      "L'escala 1:400.000 indica que 1 cm són 4 km. Dividim els 14 km reals entre 4 km per obtenir els centímetres al mapa: 14 ÷ 4 = 3,5 cm.",
  },
  {
    id: 14,
    level: "intermedi",
    category: "Escala numèrica",
    question:
      "Una ruta de senderisme té una longitud real de 3 km. Quants centímetres ocuparà aquest recorregut en un mapa topogràfic a escala 1:50.000?",
    graphicData: null,
    inputType: "number",
    options: null,
    unit: "cm",
    correctAnswer: "6",
    explanation:
      "Passem 3 km a centímetres multiplicant per 100.000: 300.000 cm. Després dividim per l'escala: 300.000 ÷ 50.000 = 6 cm (o bé 1 cm = 0,5 km i 3 ÷ 0,5 = 6 cm).",
  },
  {
    id: 15,
    level: "intermedi",
    category: "Escala gràfica",
    question:
      "Fixa't en aquesta escala gràfica on cada segment equival a 20 km. Si la distància entre dues ciutats al mapa mesura 2 segments i mig (2,5 segments), quants quilòmetres hi ha a la realitat?",
    graphicData: {
      segments: 4,
      stepValue: 20,
      unit: "km",
    },
    inputType: "number",
    options: null,
    unit: "km",
    correctAnswer: "50",
    explanation:
      "Dos segments sencers són 2 × 20 = 40 km, i mig segment és la meitat de 20 km, és a dir, 10 km. En total: 40 + 10 = 50 km.",
  },
  {
    id: 16,
    level: "intermedi",
    category: "Escala gràfica",
    question:
      "En el plànol d'una ciutat apareix aquesta escala gràfica amb segments de 500 m. Si el trajecte des de l'estació fins al museu ocupa 3 segments i mig (3,5 segments), quants metres hi ha?",
    graphicData: {
      segments: 4,
      stepValue: 500,
      unit: "m",
    },
    inputType: "number",
    options: null,
    unit: "m",
    correctAnswer: "1750",
    explanation:
      "Tres segments són 3 × 500 = 1.500 m. Mig segment és la meitat de 500 m, que són 250 m. Sumem tots dos valors: 1.500 + 250 = 1.750 m.",
  },

  // =========================================================================
  // NIVELL AVANÇAT (8 exercicis)
  // =========================================================================
  {
    id: 17,
    level: "avancat",
    category: "Escala numèrica",
    question:
      "En un mapa sense llegenda, mesures 5 cm entre dues poblacions que saps que estan a 25 km reals. Quina és l'escala numèrica d'aquest mapa? (Escriu-la en format 1:X)",
    graphicData: null,
    inputType: "scale",
    options: null,
    unit: "",
    correctAnswer: "1:500000",
    explanation:
      "Primer trobem a quants km equival 1 cm: 25 km ÷ 5 cm = 5 km. Després passem 5 km a centímetres afegint 5 zeros: 500.000 cm. L'escala és 1:500000.",
  },
  {
    id: 18,
    level: "avancat",
    category: "Escala numèrica",
    question:
      "En un plànol escolar, el pati de l'institut mesura 4 cm de llarg, però a la realitat fa 80 metres. Quina escala numèrica s'ha fet servir per dibuixar el plànol? (Format 1:X)",
    graphicData: null,
    inputType: "scale",
    options: null,
    unit: "",
    correctAnswer: "1:2000",
    explanation:
      "Dividim 80 m ÷ 4 cm = 20 m per cada centímetre del plànol. Passem 20 m a centímetres multiplicant per 100 (afegim 2 zeros): 2.000 cm. L'escala és 1:2000.",
  },
  {
    id: 19,
    level: "avancat",
    category: "Escala numèrica",
    question:
      "Dues ciutats europees separades per 250 km reals apareixen a 2,5 cm de distància en un atles. Quina és l'escala numèrica d'aquest mapa? (Format 1:X)",
    graphicData: null,
    inputType: "scale",
    options: null,
    unit: "",
    correctAnswer: "1:10000000",
    explanation:
      "Calculem quants km representa 1 cm: 250 km ÷ 2,5 cm = 100 km. Passem 100 km a cm afegint 5 zeros: 10.000.000 cm. L'escala és 1:10000000.",
  },
  {
    id: 20,
    level: "avancat",
    category: "Conversió",
    question:
      "En aquesta escala gràfica cada segment mesura exactament 1 cm al paper i representa 3 km reals. Converteix-la a escala numèrica (format 1:X).",
    graphicData: {
      segments: 4,
      stepValue: 3,
      unit: "km",
    },
    inputType: "scale",
    options: null,
    unit: "",
    correctAnswer: "1:300000",
    explanation:
      "Cada segment d'1 cm equival a 3 km reals. Per passar a escala numèrica, convertim 3 km a centímetres afegint 5 zeros: 3 × 100.000 = 300.000 cm. Resultat: 1:300000.",
  },
  {
    id: 21,
    level: "avancat",
    category: "Conversió",
    question:
      "Observa aquesta escala gràfica d'un plànol municipal on cada segment mesura 1 cm i equival a 250 m. Quina escala numèrica li correspon? (Format 1:X)",
    graphicData: {
      segments: 5,
      stepValue: 250,
      unit: "m",
    },
    inputType: "scale",
    options: null,
    unit: "",
    correctAnswer: "1:25000",
    explanation:
      "Com que cada segment d'1 cm representa 250 m, passem els metres a centímetres multiplicant per 100 (afegim 2 zeros): 250 × 100 = 25.000 cm. L'escala és 1:25000.",
  },
  {
    id: 22,
    level: "avancat",
    category: "Conversió",
    question:
      "Vols dibuixar l'escala gràfica d'un mapa d'escala numèrica 1:400.000 fent segments d'1 cm. Quins valors hauràs d'escriure sota les primeres 4 marques (començant per 0)?",
    graphicData: null,
    inputType: "choice",
    options: [
      "0 - 40 - 80 - 120 km",
      "0 - 400 - 800 - 1.200 m",
      "0 - 4 - 8 - 12 km",
      "0 - 2 - 4 - 6 km",
    ],
    unit: "",
    correctAnswer: "0 - 4 - 8 - 12 km",
    explanation:
      "A l'escala 1:400.000, cada 1 cm equival a 4 km (400.000 ÷ 100.000). Per tant, les marques d'1 cm en 1 cm avancen de 4 en 4 km: 0, 4, 8 i 12 km.",
  },
  {
    id: 23,
    level: "avancat",
    category: "Escala numèrica",
    question:
      "Necessites trobar un carrer petit i concret del centre de Barcelona. Tens quatre mapes amb escales diferents: quin et mostrarà més detall?",
    graphicData: null,
    inputType: "choice",
    options: ["1:5.000", "1:50.000", "1:250.000", "1:1.000.000"],
    unit: "",
    correctAnswer: "1:5.000",
    explanation:
      "Com més petit és el denominador, menys s'ha reduït la realitat i més gran és l'escala. El mapa 1:5.000 (1 cm = 50 m) mostra molt més detall que els altres.",
  },
  {
    id: 24,
    level: "avancat",
    category: "Escala numèrica",
    question:
      "Quina d'aquestes escales és la més adequada per representar un continent sencer com Europa en una sola pàgina del teu atles?",
    graphicData: null,
    inputType: "choice",
    options: ["1:10.000", "1:50.000", "1:500.000", "1:20.000.000"],
    unit: "",
    correctAnswer: "1:20.000.000",
    explanation:
      "Per representar una gran superfície com un continent cal una escala petita (denominador molt gran). A 1:20.000.000, 1 cm equival a 200 km, cosa que permet encabir Europa en una pàgina.",
  },
];
