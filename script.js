// === CONEXIÓN A SUPABASE (con tus claves actualizadas) ===
const supabaseUrl = 'https://njdrdyoqjbpaqzrbodza.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5qZHJkeW9xamJwYXF6cmJvZHphIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwNjE2MDQsImV4cCI6MjA3NjYzNzYwNH0.y3_9Oerm7EWY0g0xT0RJzunBK3D8ywj-BcWfWFPtGwo';
const { createClient } = supabase;
const supabaseClient = createClient(supabaseUrl, supabaseKey);

// === DATOS LOCALES (se cargarán desde Supabase) ===
let users = [];
let clientes = [];
let rutasLista = [];
let mapDriver = null;
let markers = [];

// === CATÁLOGO COMPLETO DE PRODUCTOS ===
const catalogoProductos = {
  "22": "TECATE 12 Oz",
  "24": "BOHEMIA OBSCURA N.R.",
  "25": "DR. PEPER 600 ML 12P",
  "27": "SQUIRT 600 ML.12P",
  "28": "SQUIRT 355 ML VNR 12 P",
  "30": "PEÑAFIEL 600 ML. 12P",
  "31": "PEñAFIEL MIX 600 ML 12B",
  "33": "Agua Mineral Peñafiel 12 pzas 600",
  "34": "AGUA MINETAL TWIST 600 12P",
  "41": "SQUIRT 2 LITROS 8 PZS",
  "42": "AGUA MINERAL 2 LTS. 8 BOTELLAS",
  "43": "INDIO PREMIUN -20/2",
  "62": "PEÑAFIEL LIMONADA 600 ML 12P",
  "64": "PEÑAFIEL MANGADA 600 ML 12P",
  "65": "PEÑAFIEL MANZANADA 600 ML 12P",
  "66": "PEÑAFIEL NARANJADA 600 ML 12P",
  "67": "SCHWEPPES GINGER ALE 600 ML P 12P",
  "69": "PEÑAFIEL PIÑADA 600 ML 12P",
  "83": "SUPERIOR 4X6 LATA",
  "99": "STRONGBOW GOLD 1x12",
  "100": "DR PEP 600 ML 3 PACK",
  "101": "SQUIRT 600ML 3 PACK",
  "102": "PEñAFIEL 600 3PACK",
  "103": "PEñAFIEL ADAS 600 3PACK",
  "105": "AMSTEL ULTRA 4x6 L 355",
  "144": "AMSTEL ULTRA 4x6 NR 355",
  "300": "XX OBSCURA-24/2",
  "301": "XX AMBAR PREMIER 1X20 BOT 325 ML.",
  "305": "XX LAGER-24/2",
  "306": "SOL OSCURA 1X20 BOT 355. ML RET.",
  "307": "SOL CLARA 1X20 BOT 355 ML",
  "309": "SUPERIOR- 20/2",
  "310": "SUPERIOR- 24/2",
  "321": "SQUIRT 3 LITROS 6 PACK",
  "325": "SOL REG. OBS.- 24/2",
  "372": "SOL DUAL CL- 24/2",
  "380": "MILLER HIGH LIFE 4x6 12OZ NR",
  "386": "SOL MEDIA N.R.",
  "424": "CARTA BLANCA 4X6 LATA",
  "426": "INDIO 16 OZ 12 PACK",
  "711": "NOCHE BUENA N.R. 12/2 12 OZ.",
  "712": "NOCHE BUENA N.R. 24/2 12 OZ.",
  "726": "TECATE 12 PACK LATA 16 OZ.",
  "750": "TECATE LIGTH TC 4*6B 355ML",
  "774": "ORANGE CRUSH 237ML 12PACK",
  "775": "ORANGE NARANJA12PACK 355ML",
  "782": "XX LAGER- 20/4",
  "783": "SOL DUAL CL- 20/4",
  "1193": "RED BULL ENERGY DRIK 250 MIL. 4 PZ",
  "1334": "PEÑAFIEL ADAS MANZANITA 355 12P",
  "1591": "INDIO 20/4 190 ML.",
  "1596": "TECATE 20/2 VIDRIO RETORNABLE",
  "1645": "SOL 1X12 1/4 BOT RET",
  "1655": "TECATE LITRO UN CUARTO",
  "1657": "INDIO 11/4 12 BOT",
  "1681": "ORANGE CRUSH SURTIDO 2 LITROS 8P",
  "1682": "ORANGE CRUSH NARANJADA 2LITROS 8P",
  "1697": "TECATE 12/L 355 ML.",
  "1720": "INDIO TW4*6 B 355 ML",
  "1749": "TECATE 3*8L 355ML",
  "1780": "SUPERIOR 12/1 LT.1/4",
  "1793": "XX LAGUER NR 4*6B 355 ML",
  "1845": "INDIO TW 12/2 355 ML",
  "2070": "RC Cola .237 L 12 PACK",
  "2071": "RC COLA PIEZA",
  "2072": "RC COLA 600ML 12",
  "2073": "RC COLA 600 ML 1B",
  "2193": "PEÑAFIEL AGUA MIN .355 ML. 24 P",
  "2198": "SNAPPLE TEA LIMON .473 L 12 PACK",
  "2300": "CLAMATO ALMEJA 473 12PZ",
  "2301": "CLAMATO ALMEJA 946ML 1P",
  "2306": "SQUIRT SIN AZUCAR 400 ML. 12 P.",
  "2310": "ENVASE",
  "2358": "SCHWPS MOCKTAILS PALOMA 355 ML. 6P",
  "2359": "SCHWPS MOCKTAILS MOJITO 355 ML. 6P",
  "2372": "PEÑAFIEL MANZANA ROJA .237 ML. 12P",
  "2381": "PEÑAFIEL 2 LITROS 8 BOTELLAS",
  "2382": "PEÑAFIEL LIMON 2L 8B",
  "2384": "PEÑAFIEL MANGADA 2 LTS 8 BOTELLAS",
  "2385": "PEÑAFIEL MANZANADA 2 LTS 8 BOTELLA",
  "2386": "PEÑAFIEL NARANJADA 2 LTS 8 BOTELLA",
  "2387": "PEÑAFIEL PIÑADA 2 LTS 8 BOTELLAS",
  "2586": "XX LAGUER 12 PACK 16 OZ.",
  "2625": "XX LAGUER 12 PACK LATA",
  "2634": "INDIO 12 PACK LATA",
  "2712": "SNAP DURAZNO .473 L. VNR 12 P",
  "2713": "SNAP FRAMBUESA .473 L VNR 12 P",
  "2898": "XX AMBAR 1X12 BOTELLAS 1- 1/4",
  "2986": "XX AMBAR 12 PACK 16 OZ",
  "3006": "VASOS DESECHABLES",
  "3195": "HEINEKEN 1X12 LITROS RETORNABLE",
  "3206": "RIKO POLLO 1 DISPLAY 660 GR",
  "3207": "BONICE DOBLE 1 Blister",
  "3208": "BONICESSOTE 1 blister",
  "3209": "RIKO MATE 8 DISPLAY 495 GR",
  "3210": "BONICE DOBLE DUO",
  "3247": "CHIDAS PAPAS SAL 85 GR 1 PZ",
  "3248": "CHIDAS PAPAS PICOSAS 85 GR 1PZ",
  "3249": "CHIDAS PIKOSOS 83 GR 1 PZ",
  "3250": "CHIDAS MIX BOTANAS 83 GR 1 PZ",
  "3251": "CHIDAS LOCOMIX 83 GR 1PZ",
  "3252": "CHIDAS TOTO SALS NE 110 GR 1PZ",
  "3253": "CHIDAS TOTOPOS NACHO 110 GR 1 PZ",
  "3254": "CHIDAS PIKESOS 1 83 GRS PZ",
  "3255": "CHIDAS TORNIQUESO 1PZ",
  "3256": "CHIDAS PAPAS SALSA NEGRA",
  "3257": "CHIDAS PAPAS LIMON",
  "3276": "SOL CHELADA 1X12LATAS 16 OZ",
  "3693": "CIGARRO 20 PZAS ROJO NORMAL",
  "4008": "TECATE LIGTH 16 OZ 12 L",
  "4097": "HEINEKEN 1*6 BOT NR",
  "4115": "BOHEMIA OSCURA 1 X 12 BOT 355 ML",
  "4116": "SOL BEAUTY 12/2 355 ML. N.R.",
  "4182": "HEINEKEN SILVER 4X6 LAT SLEEK 12OZ",
  "4183": "SOL MANGOYADA 1X12 LAT. 16 OZ",
  "4186": "SOL CLAMATO SAL 16OZ 12L",
  "4187": "HEINEKEN SILVER 4X6 BOT 355 ML.NR",
  "4195": "INDIO 1X12 LATA 24 OZ.",
  "4196": "HEINEKEN NR 1X12 PACK BOTELLA 355 MIL",
  "4197": "HEINEKEN 1 X 12 BOTELLAS 330 ML.",
  "4198": "HEINEKEN 24/4 N.R.",
  "4199": "HEINEKEN 16 OZ 12 pack",
  "4201": "INDIO BEAUTY 4X6 B. 355 ML.",
  "4210": "INDIO BEAUTY 1X12 355 ML. N.R.",
  "4239": "MILLER HIGH LIFE 1X12 BOT 32 OZ",
  "4240": "BOHEMIA CRISTAL 16 OZ 12 L",
  "4440": "CARTA BLANCA CAGUAMITA 300ML",
  "4485": "HEINEKEN  CERO 24B 250ML LATA",
  "4486": "HEINEKEN  CERO 24B 250ML NR",
  "4508": "CARTA BLANCA NI 1X12 LITRO 1/4 BOT.1.18",
  "4518": "INDIO BARRIL 29 LTS.",
  "4520": "BARRIL XX LAGUER 29 L",
  "4536": "XX LAGUER 1X12 1.1-4",
  "4694": "STRONGBOW APPLE ROSE 12B",
  "4770": "STRONGBOW RED BERRIE 12B",
  "4773": "Strongbow Honey 12B",
  "5035": "CARTA BLANCA 16 OZ 12 PACK",
  "5172": "LICOR CAñA JEF VAQORO 440ML 1PZ",
  "5173": "LICOR CAÑA JEFE VAQ ORO 960M 1P",
  "5174": "WHISKY McANDREWS 750 ML + 200M 1PZ",
  "5175": "VODKA ZAVERICH PREMIUM 755 ML 1P",
  "5176": "LICOR AGA JEFE AZUL EXT 1L 1PZ",
  "5177": "LICOR AGAVE EL COMPADRE 750ML 1PZ",
  "5178": "LICOR AGA JEFE EXT DURAZNO 1L",
  "5179": "LIC AGAV JEFE EXT JAMAICA 1L",
  "5227": "LICOR DE CAÑA BRONCO500 ML 1 PZ",
  "5228": "LICOR DE CAÑA BRONCO 960 ML 1 PZ",
  "5229": "LICOR DE CAÑA BRONCO 5L 1 PZ",
  "5230": "LIC AGAVE JEFE EXTR TAM PIC 1L 1P",
  "5231": "LIC AGAVE JEFE EXTR MAN PIC 1L 1P",
  "5232": "LICOR HUASTECO IMP NANCHE 440M 1P",
  "5233": "WHISKY Mc ANDREW S 200 ML 1 PZ",
  "5234": "LICOR REAL DE CAÑA COCO 600 ML 1P",
  "5235": "RTD VODKA ZAVERICH APPLE 330ML 1PZ",
  "5236": "RTD VODKA ZAVERICH BERRY 330ML 1Pz",
  "5237": "RTD VODKA ZAVERICH CITRUS 330ML 1PZ",
  "5238": "VODKA ZAVERICH PREM 1L 1 PZ",
  "5239": "RTD VODKA MOLOFF 500ML 1 PZ",
  "5240": "RTD VODKA MOLOTOFF 3L 1P",
  "5355": "LICOR REAL CAÑA MAN PIC 600ML 1P",
  "5356": "LICOR REAL CAÑA TAM PIC 600ML 1P",
  "5363": "VODKA ZAVERICH RASPBERRY 35 1 PZ.",
  "5364": "MEZCAL JOVEN FANDANGO 36 750 ML 1P",
  "5365": "RON BLANCO CUBACAÑA 36 1L 1P",
  "5366": "LICOR REAL CAñA 600ML 1P",
  "5379": "LICOR HUASTECO IMP TAM PIC 440M 1P",
  "5393": "LICOR HUASTECO IMP MAN PIC 440M 1P",
  "5394": "LICOR REAL DE CAÑA 25° 1150 ML. 1P",
  "5395": "LICOR DE CAÑA HUASTECO IMP 960M 1P",
  "5396": "LIC DE CAÑA HUAST IMP 440M 1P",
  "5397": "VODKA ZAVERICH PREM200 ML. 1PZ",
  "5398": "LICOR AGAVE EL COMPADRE 250ML.1PZ",
  "6003": "MANZANITA DELICIOSA 3LT 6P",
  "6014": "SANGRIA SEÑORIAL PET 2L/8",
  "6016": "AGUA VIE 1LT 1 B",
  "6028": "MR BLUE 473 ML 12 P",
  "6052": "MANZANITA DELICIOSA 600ML 12P",
  "6150": "SANGRIA SEÑORIAL 12P 600ML",
  "6151": "CHAPARRITA NR MIX 235 ML",
  "6188": "KOOL DRINK CITRUS 355 ML 12P",
  "6189": "KOOL DRINK DURAZNO ICE 355 ML 12P",
  "6190": "VITALOE 500 ML 12P",
  "6197": "KOOL DRINK MANGO SPICY 355 ML 12P",
  "6200": "MANZANITA BALSECA 312ML 12P",
  "6201": "MANZANITA BALSECA 600ML 12P",
  "6202": "MANZANITA BALSECA 3L 6P",
  "6203": "AGUA VIE 600ML 24P",
  "6204": "AGUA VIE 1.5L 12P",
  "6205": "SANGRIA DEL CONDE 312 ML 12 P",
  "6206": "SANGRÌA DEL CONDE 600ML 12P",
  "6208": "MANZANITA DELICIOSA 312ML 12P",
  "6209": "VIVE 100 % 600ML BLUE BERRY SIX PAC",
  "6211": "VIVE 100 % 600 ML SIX  CITRUS",
  "6215": "AGUA VIE 1LT 12P",
  "6242": "BALSECA TEHUCAN AM 600ML 12P",
  "6243": "BALSECA TEHUACAN AM 2L 8P",
  "6256": "CHAPARRITA 355 ML PET 1P",
  "6257": "SANGRIA SEÑORIAL 355 ML12B",
  "6258": "CHAPARRITA MIX 12B",
  "6259": "SANGRIA SEÑORIAL SIN AZUCAR 600 12P",
  "6260": "SANGRIA SEÑORIAL SIN AZUCAR 600 1P",
  "6314": "AMPER BLUEBERRY ENERGY 473 ML",
  "6315": "AMPER KALACA 2x6x437ML.",
  "6316": "AMPER PEDRATOR Z 473 ML",
  "6318": "VIVE 100 % 600 ML SIX PACK",
  "6349": "AMPER REG 473 ML",
  "6354": "VIVE 100 % 300 ML 12 P",
  "6368": "KOSAKO FRUTOS ROJOS PET 600 ML. 12",
  "6370": "KOSAKO MANGO PET 600 ML. 12 PZ.",
  "6373": "MANZANITA DELICIOSA 600ML 12P",
  "6381": "VITALOE 320 ML 12P",
  "6384": "AMPER BEAT 473 ML",
  "6396": "KOOL DRINK BLUEBERRY 355 ML 12P",
  "6434": "INDIO N.R. 1X12 BOT. 940 ML.",
  "6520": "AMPER SPEED 473 ML 12P",
  "6901": "KOSAKO MORA AZUL 2LT",
  "6903": "KOSAKO MORA AZUL 600ML",
  "7001": "NUPEC ADULTO 2 KG",
  "7002": "NUPEC ADULTO 20 KG",
  "7003": "NUCAN 900 GR",
  "7004": "NUCAN ADULTO 1.8 KG",
  "7005": "NUPEC ADULTO RP 2 KG",
  "7006": "OPTIMO SELECTO ADULTO 4KG",
  "7007": "OPTIMO SELECTO ADULTO 25KG",
  "7008": "NUPEC SENIOR 02KG",
  "7009": "OPTIMO SELECTO ADULTO 2KG",
  "7010": "NUPEC WEIGHT CONTROL 02KG",
  "7011": "NUPEC SENSITIVE 02KG",
  "7014": "NUPEC CACHORRO 2 KG",
  "7015": "NUPEC CACHORRO 20KG",
  "7016": "OPTIMO CACHORRO SELECTO 2KG",
  "7017": "NUPEC CACHORRO RP 2 KG",
  "7018": "NUCAN CACHORRO 20 KILO",
  "7019": "NUCAN CACHORRO 1.8KG",
  "7020": "NUCAN CACHORRO 900 GR",
  "7021": "NUCAN CACHORRO 22 KG (PR)",
  "7022": "NUPEC SENSITIVE RP 02KG",
  "7023": "NUCAT 1.8KG",
  "7024": "NUCAT 1.8KG",
  "7025": "NUCAT 15KG",
  "7026": "NUCAT 0.9 KG",
  "7027": "NUCAN ADULTO 25 KG",
  "7028": "NUPEC ADULTO RP 8 KG",
  "7029": "NUPEC FIRST CARE 2K",
  "7030": "OPTIMO CACHORRO SELECTO 4KG",
  "7031": "NUPEC CACHORRO 5K",
  "7032": "NUPEC CACHORRO RP8K",
  "7033": "NUPEC ADULTO 5K",
  "7034": "NUPEC SENIRO RP2K",
  "7035": "NUPEC WEIGHT CONTROL 8 K",
  "7036": "NUPEC SENSITIVE 8KG",
  "7037": "NUPEC RELAX 180GR",
  "7038": "NUPEC DENTAL CARE 180GR",
  "7039": "NUPEC DIGESTIVE CARA 180GR",
  "7040": "CLUSTER NUPEC DIGESTIVE",
  "7041": "CLUSTER NUPEC FELINO URINARY",
  "7055": "NUPEC CACHORRO 8K",
  "7056": "NUPEC ADULTO 8K",
  "7060": "OPTIMO CACHORRO SEL 20K",
  "7061": "NUFIT ADULTONFV2K",
  "7062": "NUCAN CACHORRO 15 KG",
  "7063": "NUCAN SENIOS 15KG",
  "7064": "NUCAN ADULTO RP 15KG",
  "7100": "MAX PET 20KG",
  "7210": "BN BASIC ADULTO 20KG",
  "7216": "PERRAZO ADULTO 20 KG",
  "7217": "PERRAZO CACHORRO 15 KG",
  "7219": "NUFIT CACHORRO NFV 20 KG",
  "7220": "NUPEC JOINT CARE 180 GR",
  "7221": "NUPEC DENTAL CARE 180 GR",
  "7222": "NUPEC TRAINING 180 GR",
  "7223": "CLUSTER NUPEC PUPPY WET 100 GR",
  "7224": "CLUSTER NUPEC SENIOR WET 100 GR",
  "7225": "CLUSTER NUPEC FEL IND WET 100GR",
  "7226": "CLUSTER NUPEC FEL KIT WET 100GR",
  "7309": "RINGO ADULTO 25 KG",
  "8012": "MALTEADA CHOCOLEON 236ML",
  "8047": "MALTEADA VAINILLA 236ML",
  "8048": "MALTEADA FRESA 236 ML",
  "8128": "LECHE PARCIAL 900 BOLSA",
  "8131": "LECHE COMBI CB2 1000ML",
  "8132": "CHOCOLEON BOLSA 900 ML UHT",
  "9011": "TECATE LIGTH LATA 1 X 12 355ML",
  "9017": "TECATE LIGTH 20/4 RET",
  "9028": "TECATE LIGHT 20/2 RET",
  "9301": "XX LAGUER 4X6 LATA 355ML",
  "9302": "TECATE LIGTHT 4x6L 355ML",
  "9307": "TECATE 12/24 24OZ",
  "9313": "XX LAGUER 1X20 325 ML",
  "9392": "XX AMBAR NR4x6 BOT",
  "9901": "INDIO 16 OZ 24 PACK",
  "9902": "TKT 16 OZ 24 L",
  "9903": "XX LAGUER NR 12 PACK",
  "9904": "XX LAGUER 16OZ 24 L",
  "9905": "SOL CHELADA 16 OZ 24 L",
  "9906": "TKT LIGTH 16 OZ 24 L",
  "9907": "SOL MANGOYADA16 OZ 24L",
  "9908": "SOLCLAMATO SAL 16 OZ 24 L",
  "9909": "HEINEKEN 16 OZ 24 L",
  "9910": "BOHEMIA 16 OZ 24 L",
  "9911": "CARTA BLANCA 16OZ 24L",
  "9998": "LATA GENERICA 12 PACK",
  "9999": "LATA GENERICA"
};

// === CARGAR DESDE LA NUBE ===
async function loadFromLocalStorage() {
  try {
    const { data: clientesData, error: clientesError } = await supabaseClient.from('clientes').select('*');
    if (clientesError) throw clientesError;
    clientes = clientesData || [];

    const { data: usersData, error: usersError } = await supabaseClient.from('users').select('*');
    if (usersError) throw usersError;
    users = usersData || [];

    const { data: rutasData, error: rutasError } = await supabaseClient.from('rutas').select('nombre');
    if (rutasError) throw rutasError;
    rutasLista = rutasData ? rutasData.map(r => r.nombre) : [];

    console.log("✅ Datos cargados desde Supabase");
    initAdmin();
    loadRutasSelects();
    loadChoferesSelect();
    loadClientesSelect();

  } catch (error) {
    console.error('❌ Error al cargar desde Supabase:', error.message);
    alert("Error al cargar datos. Revisa tu conexión.");
  }

  // Datos por defecto si falla
  if (clientes.length === 0 && users.length === 0) {
    users = [
      { username: "admin1", password: "admin123", role: "admin" },
      { username: "chofer1", password: "1234", role: "chofer" }
    ];
    rutasLista = ["Ruta Norte", "Ruta Sur", "Ruta Centro"];
  }
}

// === GUARDAR EN LA NUBE ===
async function saveToLocalStorage() {
  try {
    await supabaseClient.from('clientes').delete().match({});
    await supabaseClient.from('clientes').insert(clientes);

    await supabaseClient.from('users').delete().match({});
    await supabaseClient.from('users').insert(users);

    await supabaseClient.from('rutas').delete().match({});
    await supabaseClient.from('rutas').insert(rutasLista.map(nombre => ({ nombre })));

    console.log("✅ Datos guardados en Supabase");
  } catch (error) {
    console.error('❌ Error al guardar en Supabase:', error.message);
  }
}

// === ESCUCHA EN TIEMPO REAL (esto hace que todos vean los cambios al instante) ===
function startRealtimeSync() {
  const channel = supabaseClient.channel('public-db-changes')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'clientes' },
      (payload) => {
        console.log('Cambio en clientes:', payload);
        loadFromLocalStorage();
      }
    )
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'users' },
      (payload) => {
        console.log('Cambio en usuarios:', payload);
        loadFromLocalStorage();
      }
    )
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'rutas' },
      (payload) => {
        console.log('Cambio en rutas:', payload);
        loadFromLocalStorage();
      }
    )
    .subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        console.log('✅ Conexión en tiempo real activa');
      } else {
        console.error('❌ Error en la conexión en tiempo real:', status);
      }
    });
}

// === INICIALIZACIÓN ===
document.addEventListener("DOMContentLoaded", function () {
  loadFromLocalStorage();
  startRealtimeSync(); // 🔥 Activamos la escucha en tiempo real

  if (document.getElementById("driverMap")) {
    initDriverMap();
  }

  const clientForm = document.getElementById("clientForm");
  if (clientForm) {
    clientForm.addEventListener("submit", handleClientSubmit);
  }

  const userForm = document.getElementById("userForm");
  if (userForm) {
    userForm.addEventListener("submit", handleUserSubmit);
  }

  setupTabs();
});