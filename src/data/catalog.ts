export type CategoryId =
  | 'Electrodomésticos'
  | 'Herramientas'
  | 'Para dama'
  | 'Motores'
  | 'Cámaras';

export type BrandId =
  | 'sentinela'
  | 'intelbras'
  | 'zkteco'
  | 'hp'
  | 'tolsen'
  | 'targus'
  | 'igecast'
  | 'imou';

export interface BrandInfo {
  id: BrandId;
  name: string;
  logo: string;
  specialty: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brandId: BrandId;
  category: CategoryId;
  priceBs: number;
  image: string;
  summary: string;
  includes?: string;
  specs: { label: string; value: string }[];
  stockStatus: 'En stock' | 'Stock limitado';
  warranty: string;
  featured?: boolean;
}

export const ESCOBAR_LOGO = '/assets/aistudio/logo_escobar_6cef9b17.png';

export const CONTACT_INFO = {
  phoneDisplay: '702-95812',
  whatsappDigits: '59170295812',
  facebookHandle: 'Grupo Escobar',
  facebookUrl: 'https://www.facebook.com/search/top?q=Grupo%20Escobar',
  tiktokHandle: 'GrupoEscobar',
  tiktokUrl: 'https://www.tiktok.com/@GrupoEscobar',
};

export const CATEGORIES: CategoryId[] = [
  'Electrodomésticos',
  'Herramientas',
  'Para dama',
  'Motores',
  'Cámaras',
];

export const CATEGORY_DETAILS: Record<CategoryId, string> = {
  Electrodomésticos: 'Impresoras Smart Tank y Láser, cerraduras digitales, porteros y purificadores.',
  Herramientas: 'Taladros, rotomartillos, amoladoras, soldadoras, sets Cr-V y cargadores.',
  'Para dama': 'Laptops ultraligeras, mochilas convertibles, ejecutivas y accesorios.',
  Motores: 'Automatizadores de portón, energizadores rurales, hilos y aisladores.',
  Cámaras: 'Cámaras Wi-Fi 360° e IA, grabadores DVR Multi HD y biometría facial.',
};

export const BRANDS: BrandInfo[] = [
  {
    id: 'sentinela',
    name: 'Sentinela Eletrônicos',
    logo: '/assets/brands/sentinela.png',
    specialty: 'Cargadores inteligentes, eletrificadores y purificadores',
  },
  {
    id: 'intelbras',
    name: 'Intelbras',
    logo: '/assets/brands/intelbras.png',
    specialty: 'CCTV, cerraduras digitales, porteros, motores y cercas eléctricas',
  },
  {
    id: 'zkteco',
    name: 'ZKTeco',
    logo: '/assets/brands/zkteco.png',
    specialty: 'Control biométrico facial, huella y asistencia',
  },
  {
    id: 'hp',
    name: 'HP',
    logo: '/assets/brands/hp.png',
    specialty: 'Impresión Smart Tank, LaserJet, DeskJet y laptops',
  },
  {
    id: 'tolsen',
    name: 'TOLSEN',
    logo: '/assets/brands/tolsen.png',
    specialty: 'Herramientas manuales, eléctricas y soldadoras industriales',
  },
  {
    id: 'targus',
    name: 'Targus',
    logo: '/assets/brands/targus.png',
    specialty: 'Mochilas convertibles, ejecutivas EcoSmart y bases enfriadoras',
  },
  {
    id: 'igecast',
    name: 'iGECAST',
    logo: '/assets/brands/igecast.png',
    specialty: 'Hilos electroplásticos, aisladores Anti-UV y kits rurales',
  },
  {
    id: 'imou',
    name: 'IMOU',
    logo: '/assets/brands/imou.png',
    specialty: 'Cámaras inteligentes Wi-Fi 360°, IA y exterior IP66/IP67',
  },
];

export const BRAND_MAP: Record<BrandId, BrandInfo> = Object.fromEntries(
  BRANDS.map((b) => [b.id, b])
) as Record<BrandId, BrandInfo>;

export const PRODUCTS: Product[] = [
  // ================= IMOU (5 productos) =================
  {
    id: 'imou-ranger-2c',
    sku: 'IPC-TA42P',
    name: 'Cámara Smart Wi-Fi 360° IMOU Ranger 2C 4MP',
    brandId: 'imou',
    category: 'Cámaras',
    priceBs: 340,
    image: '/assets/products/imou-ranger-2c.png',
    summary:
      'Sensor CMOS 4MP (2560×1440), rotación 355° H / -5° a 80° V, detección humana y audio bidireccional.',
    includes: 'Cámara, adaptador DC 5V 1A, cable de alimentación, kit de montaje y guía rápida.',
    specs: [
      { label: 'Sensor e Imagen', value: '1/2.7" 4MP CMOS · 2560 × 1440 a 25/30 fps' },
      { label: 'Lente y Visión', value: '3.6 mm fijo (92° H / 48° V) · Visión nocturna 10 m' },
      { label: 'Movimiento PT', value: '355° horizontal / -5° a 80° vertical · Zoom 8x' },
      { label: 'Compresión y Audio', value: 'H.265 / H.264 · Micrófono y altavoz integrados' },
      { label: 'Alertas Inteligentes', value: 'Detección humana, movimiento y sonido anormal' },
      { label: 'Conectividad', value: 'Wi-Fi IEEE 802.11b/g/n (50 m), ONVIF, App Imou' },
      { label: 'Almacenamiento', value: 'Ranura MicroSD hasta 256 GB / Nube' },
      { label: 'Dimensiones y Peso', value: '106.1 × 77.4 × 77.4 mm · 244 g · DC 5V 1A (<5W)' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
    featured: true,
  },
  {
    id: 'imou-cruiser-dual',
    sku: 'IPC-S7XP-6M0WED',
    name: 'Cámara Exterior IMOU Cruiser Dual Lente 6MP Wi-Fi',
    brandId: 'imou',
    category: 'Cámaras',
    priceBs: 620,
    image: '/assets/products/imou-cruiser-dual.png',
    summary:
      'Doble lente (3MP fijo + 3MP PTZ motorizado), visión nocturna a color, sirena de 110 dB y protección IP66.',
    includes: 'Cámara IMOU Cruiser Dual, adaptador de corriente, plantilla, tornillería y conector impermeable.',
    specs: [
      { label: 'Óptica Dual', value: 'Lente superior fijo 3MP + Lente inferior PTZ motorizado 3MP' },
      { label: 'Cobertura simultánea', value: 'Monitorea dos zonas distintas al mismo tiempo desde una cámara' },
      { label: 'Visión nocturna', value: '4 modos inteligentes a todo color hasta 30 metros' },
      { label: 'Disuasión activa', value: 'Reflectores integrados + sirena de 110 dB y audio bidireccional' },
      { label: 'Protección exterior', value: 'Certificación IP66 resistente a lluvia, sol y polvo' },
      { label: 'Conectividad', value: 'Wi-Fi doble antena externa + puerto Ethernet RJ45' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
    featured: true,
  },
  {
    id: 'imou-bullet-2c',
    sku: 'IPC-F22P',
    name: 'Cámara Exterior Wi-Fi IMOU Bullet 2C Full HD 1080p IP67',
    brandId: 'imou',
    category: 'Cámaras',
    priceBs: 365,
    image: '/assets/products/imou-bullet-2c.png',
    summary:
      'Cámara exterior con doble antena Wi-Fi, detección humana inteligente, visión nocturna IR 30m y sellado IP67.',
    includes: 'Cámara IMOU Bullet 2C, fuente 12V DC, conector impermeable, plantilla y tornillos.',
    specs: [
      { label: 'Sensor e Imagen', value: '1/2.8" 2MP CMOS Progresivo · 1920 × 1080 (Full HD)' },
      { label: 'Lente y Visión', value: '2.8 mm gran angular (102° H) · Visión nocturna IR 30 m' },
      { label: 'Compresión y Audio', value: 'H.265 / H.264 · Micrófono integrado de alta sensibilidad' },
      { label: 'Conectividad', value: 'Wi-Fi IEEE 802.11b/g/n doble antena (100 m campo abierto) + RJ45' },
      { label: 'Almacenamiento', value: 'Ranura MicroSD hasta 256 GB / NVR ONVIF / Nube Imou' },
      { label: 'Protección y Peso', value: 'Certificación IP67 intemperie · 147.7 × 74.2 × 74.2 mm · 244 g' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'imou-rex-3d',
    sku: 'IPC-GK2DP-3C0W',
    name: 'Cámara Interior 360° IMOU Rex 3D 3MP (2K) Pan & Tilt',
    brandId: 'imou',
    category: 'Cámaras',
    priceBs: 390,
    image: '/assets/products/imou-rex-3d.png',
    summary:
      'Diseño esférico negro 3MP (2304×1296), detección de personas/mascotas, modo privacidad y puerto Ethernet.',
    includes: 'Cámara IMOU Rex 3D, adaptador 5V, cable USB, base de montaje y guía rápida.',
    specs: [
      { label: 'Resolución 2K', value: '1/2.8" 3MP CMOS (2304 × 1296) hasta 25/30 fps' },
      { label: 'Cobertura PT', value: 'Giro horizontal 355° / inclinación vertical 0° a 90° · Zoom 8x' },
      { label: 'Inteligencia IMOU Sense', value: 'Detección precisa de humanos, mascotas y sonidos anormales' },
      { label: 'Privacidad y Audio', value: 'Obturador físico de privacidad + audio bidireccional y sirena' },
      { label: 'Conectividad', value: 'Wi-Fi IEEE 802.11b/g/n + puerto Ethernet 100 Mbps' },
      { label: 'Almacenamiento y Peso', value: 'MicroSD hasta 256 GB · 90 × 90 × 104 mm · 206 g' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'imou-cue-2',
    sku: 'IPC-C22EP',
    name: 'Cámara Compacta Wi-Fi IMOU Cue 2 1080p 131° + Sirena',
    brandId: 'imou',
    category: 'Cámaras',
    priceBs: 260,
    image: '/assets/products/imou-cue-2.png',
    summary:
      'Lente súper gran angular de 131° para cubrir habitaciones completas, sirena integrada y base magnética.',
    includes: 'Cámara IMOU Cue 2, base magnética, adaptador USB, cable de 2m y adhesivo 3M.',
    specs: [
      { label: 'Sensor y Lente', value: '1/2.7" 2MP Full HD · Lente 2.8 mm ultra gran angular (131° D)' },
      { label: 'Visión Nocturna', value: 'Infrarroja automática hasta 10 metros en oscuridad total' },
      { label: 'Audio y Disuasión', value: 'Sirena integrada + micrófono y parlante bidireccional' },
      { label: 'Detección Inteligente', value: 'Detección humana IA y alarma por sonido anormal (llanto/vidrio)' },
      { label: 'Almacenamiento', value: 'MicroSD hasta 256 GB / Compresión H.265' },
      { label: 'Dimensiones y Peso', value: '66 × 33 × 109 mm · 99 g · Alimentación DC 5V 1A (3.1W)' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },

  // ================= TOLSEN (6 productos) =================
  {
    id: 'tolsen-87212',
    sku: '87212',
    name: 'Taladro Inalámbrico TOLSEN MP20V Li-Ion (20V)',
    brandId: 'tolsen',
    category: 'Herramientas',
    priceBs: 890,
    image: '/assets/products/tolsen-87212.webp',
    summary:
      '2 velocidades (0–400 / 0–1500 rpm), 35 N.m de torque, 21+1 ajustes y luz LED de trabajo integrada.',
    includes: '2 baterías Li-Ion 20V 2.0Ah, cargador rápido 1h (220-240V) y bolso de lona.',
    specs: [
      { label: 'Voltaje', value: '20V Litio-Ion (Plataforma MP20V)' },
      { label: 'Velocidad sin carga', value: '0–400 / 0–1500 min⁻¹ (2 velocidades)' },
      { label: 'Torque máximo', value: '35 N.m (310 in.lbs.) · 21+1 posiciones' },
      { label: 'Mandril', value: 'Sin llave 0.8 – 10 mm (3/8") con bloqueo automático' },
      { label: 'Capacidad perforación', value: 'Madera 25 mm (1") · Acero 10 mm (3/8")' },
      { label: 'Funciones', value: 'Velocidad electrónica, reversa, luz LED y clip cinturón' },
      { label: 'Certificación', value: 'Aprobación CE · Indicador LED de carga en batería' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
    featured: true,
  },
  {
    id: 'tolsen-15145',
    sku: '15145',
    name: 'Juego de Dados y Herramientas TOLSEN 15145 (94 Piezas)',
    brandId: 'tolsen',
    category: 'Herramientas',
    priceBs: 760,
    image: '/assets/products/tolsen-15145.webp',
    summary:
      'Set industrial de 94 piezas en acero Cromo-Vanadio con ratchets 72 dientes de 1/2" y 1/4", dados largos y puntas S2.',
    includes: 'Maletín rígido BMC con 94 piezas completas métricas de 1/2" y 1/4".',
    specs: [
      { label: 'Cuadrante 1/2"', value: 'Ratchet 72 dientes, 18 dados (10–32mm), 4 dados largos (14–19mm), bujía 16/21mm' },
      { label: 'Cuadrante 1/4"', value: 'Ratchet 72 dientes, 13 dados (4–14mm), 8 dados largos (6–13mm), barra flexible 150mm' },
      { label: 'Puntas y Accesorios', value: '17 puntas de dado S2, 15 bits Cr-V (8×30mm), 3 llaves Allen (1.5–2.5mm)' },
      { label: 'Extensiones y Juntas', value: 'Extensiones 50, 100, 125 y 250mm + 2 juntas universales' },
      { label: 'Material y Estuche', value: 'Acero Cromo-Vanadio (Cr-V) + S2 en maletín BMC' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'tolsen-79521',
    sku: '79521',
    name: 'Amoladora Angular Industrial TOLSEN 79521 (950W / 125mm)',
    brandId: 'tolsen',
    category: 'Herramientas',
    priceBs: 420,
    image: '/assets/products/tolsen-79521.jpg',
    summary:
      'Potente amoladora industrial de 950W para discos de 125 mm (5") a 11.000 rpm, con caja de engranajes metálica.',
    includes: 'Empuñadura lateral, guarda protectora de disco, llave de ajuste, 1 par de carbones y maletín BMC.',
    specs: [
      { label: 'Potencia de entrada', value: '950W · Tensión nominal 220–230V ~ 50Hz' },
      { label: 'Diámetro de disco', value: '125 mm (5 pulgadas)' },
      { label: 'Velocidad sin carga', value: '11.000 r/min' },
      { label: 'Accesorios incluidos', value: 'Mango auxiliar, llave, guarda protectora y carbones de repuesto' },
      { label: 'Certificación y Empaque', value: 'Certificación CE · Presentación en maletín rígido BMC' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'tolsen-79512',
    sku: '79512',
    name: 'Rotomartillo Industrial SDS-Plus TOLSEN 79512 (1100W / 5.0J)',
    brandId: 'tolsen',
    category: 'Herramientas',
    priceBs: 1080,
    image: '/assets/products/tolsen-79512.jpg',
    summary:
      'Rotomartillo Force Xpress de 1100W con 5.0 Joules de energía de impacto, sistema SDS-Plus y 3 modos de operación.',
    includes: '3 brocas SDS-Plus (8/10/12mm), 1 cincel plano, 1 punta, grasa lubricante, carbones y maletín BMC.',
    specs: [
      { label: 'Potencia y Energía', value: '1100W · Energía de impacto 5.0 Joules' },
      { label: 'Velocidad e Impacto', value: '900 r/min · Tasa de impacto 4.300 gpm' },
      { label: 'Capacidad de perforación', value: 'Hormigón 28 mm · Madera 42 mm · Acero 13 mm' },
      { label: 'Modos de trabajo', value: 'Rotación, rotomartillo y cincelado (SDS-Plus)' },
      { label: 'Alimentación y Cable', value: '220–240V ~ 50/60Hz · Cable VDE de 2 m · Certificación CE' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'tolsen-79504',
    sku: '79504',
    name: 'Taladro Percutor Industrial TOLSEN 79504 (650W / 13mm)',
    brandId: 'tolsen',
    category: 'Herramientas',
    priceBs: 375,
    image: '/assets/products/tolsen-79504.webp',
    summary:
      'Taladro percutor reversible de 650W con velocidad variable hasta 3.000 rpm, mandril metálico de 13 mm y tope de profundidad.',
    includes: 'Empuñadura lateral ergonómica, varilla medidora de profundidad, llave de mandril y par de carbones.',
    specs: [
      { label: 'Potencia Nominal', value: '650W · Tensión 220–240V ~ 50/60Hz' },
      { label: 'Velocidad e Impacto', value: '0–3.000 r/min · 0–48.000 impactos/min' },
      { label: 'Mandril', value: '13 mm (1/2") con llave metálica de ajuste' },
      { label: 'Funciones', value: 'Selector percutor/rotación, gatillo reversible y bloqueo continuo' },
      { label: 'Cable y Certificación', value: 'Cable de 2 metros con enchufe VDE · Certificación CE' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'tolsen-44011',
    sku: '44011',
    name: 'Soldadora Inverter IGBT TOLSEN 44011 MMA 120A Portátil',
    brandId: 'tolsen',
    category: 'Herramientas',
    priceBs: 950,
    image: '/assets/products/tolsen-44012.webp',
    summary:
      'Máquina de soldar inverter IGBT DC con visor digital de amperaje (20–120A), Hot Start, Arc Force y Anti-Stick.',
    includes: 'Pinza porta-electrodo, pinza de masa, cepillo/piqueta, careta de mano y correa de transporte.',
    specs: [
      { label: 'Rango de corriente', value: '20A – 120A DC · Display digital de precisión' },
      { label: 'Tecnología Inverter', value: 'IGBT monofásica 220–240V ~ 50/60Hz · Ciclo trabajo 40%' },
      { label: 'Electrodos compatibles', value: '1.6 mm a 3.2 mm (rutilo, básico e inoxidable)' },
      { label: 'Asistencia de arco', value: 'Hot Start automático, Arc Force y protección Anti-Stick' },
      { label: 'Protección térmica', value: 'Ventilación forzada, índice IP21S y aislamiento clase F' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },

  // ================= INTELBRAS (7 productos) =================
  {
    id: 'intelbras-dc800',
    sku: 'DC-800-AL',
    name: 'Motor Corredizo Intelbras DC 800 AL + Central y Controles',
    brandId: 'intelbras',
    category: 'Motores',
    priceBs: 1890,
    image: '/assets/products/intelbras-dc800.webp',
    summary:
      'Automatizador para portones corredizos con central electrónica integrada, fin de carrera y destrabe por llave.',
    includes: 'Motor DC 800 AL, placa central de mando, 2 controles remotos y llaves de destrabe.',
    specs: [
      { label: 'Aplicación', value: 'Portones corredizos residenciales y comerciales' },
      { label: 'Tecnología', value: 'Central electrónica con freno y rampa configurable' },
      { label: 'Fin de carrera', value: 'Sensor magnético Hall de alta precisión' },
      { label: 'Destrabe manual', value: 'Palanca frontal protegida con llave mecánica' },
      { label: 'Controles', value: '2 controles remotos Intelbras incluidos' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
    featured: true,
  },
  {
    id: 'intelbras-mhdx-1004',
    sku: 'MHDX-1004-C',
    name: 'Grabador DVR Intelbras MHDX 1004-C 4 Canales + HDD 1TB',
    brandId: 'intelbras',
    category: 'Cámaras',
    priceBs: 1450,
    image: '/assets/products/intelbras-mhdx-1004.jpg',
    summary:
      'DVR Multi HD compatible con HDCVI, AHD, HDTVI, Analógica e IP, compresión H.265+ y disco WD Purple 1TB.',
    includes: 'DVR Intelbras MHDX 1004-C, disco duro WD Purple 1.0 TB SATA, fuente y mouse.',
    specs: [
      { label: 'Tecnologías Multi HD', value: 'HDCVI, AHD, HDTVI, Analógica (CVBS) e IP' },
      { label: 'Canales', value: '4 canales BNC + modo híbrido IP' },
      { label: 'Compresión de Video', value: 'H.265+ / H.265 / H.264 (ahorro hasta 70% espacio)' },
      { label: 'Salidas de Video', value: 'HDMI y VGA simultáneas' },
      { label: 'Almacenamiento', value: 'Disco duro WD Purple 1.0 TB optimizado 24×7 incluido' },
      { label: 'Acceso Remoto', value: 'App Intelbras iSIC Lite y software S.I.M. Next' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
    featured: true,
  },
  {
    id: 'intelbras-ifr-3000',
    sku: 'IFR-3000',
    name: 'Cerradura Digital Inteligente Intelbras IFR 3000',
    brandId: 'intelbras',
    category: 'Electrodomésticos',
    priceBs: 980,
    image: '/assets/products/intelbras-ifr-3000.webp',
    summary:
      'Cerradura de embutir con manija integrada, teclado táctil luminoso para 100 contraseñas y estándar ABNT 14913.',
    includes: 'Unidad externa e interna, máquina de embutir ABNT 14913, 4 pilas AA y plantilla de montaje.',
    specs: [
      { label: 'Acceso', value: 'Teclado touch screen luminoso hasta 100 contraseñas' },
      { label: 'Compatibilidad puertas', value: 'Madera o metal de 30 mm a 60 mm de espesor' },
      { label: 'Mecanismo', value: 'Estándar ABNT 14913 (reemplaza cerraduras mecánicas convencionales)' },
      { label: 'Alimentación', value: '4 pilas alcalinas AA (~10 meses) + emergencia externa 9V' },
      { label: 'Funciones de seguridad', value: 'Bloqueo automático, No Molestar y alarma anti-arrombamento' },
      { label: 'Automatización', value: 'Integrable con Hub Zigbee ICA 1001 y app Izy Smart (Alexa/Google)' },
    ],
    stockStatus: 'En stock',
    warranty: '24 meses oficial Intelbras',
  },
  {
    id: 'intelbras-elc-5001',
    sku: 'ELC-5001',
    name: 'Central de Cerca Eléctrica Intelbras ELC 5001 (12.000V)',
    brandId: 'intelbras',
    category: 'Motores',
    priceBs: 540,
    image: '/assets/products/intelbras-elc-5001.jpg',
    summary:
      'Central de choque hasta 1.600 m lineales con tensión ajustable (8k/10k/12kV), soporte a 30 sensores inalámbricos y IPX4.',
    includes: 'Central Intelbras ELC 5001 con cargador de batería flotante integrado.',
    specs: [
      { label: 'Tensión de salida', value: 'Ajustable por jumper: 8.000V / 10.000V / 12.000V pulsativos' },
      { label: 'Capacidad de perímetro', value: 'Hasta 1.600 metros lineales de acero inoxidable' },
      { label: 'Dispositivos inalámbricos', value: 'Soporta hasta 30 sensores o controles (modulación OOK)' },
      { label: 'Alimentación AC/DC', value: '115–230 VAC (4,5W) + cargador para batería 12V' },
      { label: 'Protección y Medidas', value: 'Grado IPX4 · 275 × 215 × 85 mm · 1,15 kg' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'intelbras-ipr-8010',
    sku: 'IPR-8010',
    name: 'Portero Electrónico Residencial Intelbras IPR 8010 (2 Portones)',
    brandId: 'intelbras',
    category: 'Electrodomésticos',
    priceBs: 340,
    image: '/assets/products/intelbras-ipr-8010.jpg',
    summary:
      'Intercomunicador residencial que abre hasta 2 cerraduras (eléctrica y automatizador), hasta 3 extensiones internas y alarma Tamper.',
    includes: 'Módulo externo anti-intemperie, módulo interno auricular y kit de fijación.',
    specs: [
      { label: 'Accionamiento dual', value: 'Abre hasta 2 portones: salida 12V para cerradura + contacto seco' },
      { label: 'Expansión interna', value: 'Soporta hasta 3 módulos internos adicionales (extensiones)' },
      { label: 'Instalación simple', value: 'Conexión a solo 2 hilos entre módulo externo e interno' },
      { label: 'Alimentación Full Range', value: '100–240 VAC automático en el módulo interno (sin fuente externa)' },
      { label: 'Seguridad Tamper', value: 'Alarma sonora si el módulo exterior es manipulado o retirado' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses oficial Intelbras',
  },
  {
    id: 'intelbras-imx',
    sku: 'MBO-IMX-1080',
    name: 'Cámara Smart Wi-Fi Intelbras iMX Full HD 1080p con IA (Mibo)',
    brandId: 'intelbras',
    category: 'Cámaras',
    priceBs: 330,
    image: '/assets/products/intelbras-imx.jpg',
    summary:
      'Cámara interior Mibo Cam Full HD con gran angular de 131°, detección de personas por IA, audio bidireccional y compatibilidad Alexa.',
    includes: 'Cámara Intelbras iMX, base magnética, fuente USB 5V, cable de 2m y placa metálica.',
    specs: [
      { label: 'Imagen y Campo', value: 'Full HD 1080p · Lente 2.8 mm con ángulo de visión 131° diagonal' },
      { label: 'Inteligencia Artificial', value: 'Detección diferenciada de personas y alerta por ruidos' },
      { label: 'Audio y Visión', value: 'Interacción por voz bidireccional · Visión nocturna IR 10 metros' },
      { label: 'Ecosistema Mibo', value: 'App Mibo Cam, compatible con Alexa, Google Assistant y DVR/NVR' },
      { label: 'Almacenamiento', value: 'Ranura MicroSD hasta 256 GB y opción Mibo Cloud' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses oficial Intelbras',
  },
  {
    id: 'intelbras-vhd-1120',
    sku: 'VHD-1120-B',
    name: 'Cámara Bullet Exterior Intelbras VHD 1120 B G7 Multi HD 720p',
    brandId: 'intelbras',
    category: 'Cámaras',
    priceBs: 185,
    image: '/assets/products/intelbras-vhd-1120.webp',
    summary:
      'Cámara CCTV exterior Multi HD compatible con 4 protocolos (HDCVI, AHD, HDTVI y CVBS), infrarrojo 20m y protección IP67.',
    includes: 'Cámara Intelbras VHD 1120 B G7 con soporte articulado integrado y kit de tornillos.',
    specs: [
      { label: 'Protocolos Multi HD', value: 'Compatible con DVR HDCVI, AHD, HDTVI y Analógico (CVBS)' },
      { label: 'Resolución y Lente', value: 'HD 720p (1 MP) · Lente 2.8 mm gran angular (109° H)' },
      { label: 'Alcance Nocturno', value: 'IR Inteligente hasta 20 metros con filtro mecánico IRCUT' },
      { label: 'Protección Exterior', value: 'Carcasa sellada IP67 + protección contra sobretensión eléctrica' },
      { label: 'Alimentación', value: '12 VDC (consumo máx. 2,1W)' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses oficial Intelbras',
  },

  // ================= ZKTECO (4 productos) =================
  {
    id: 'zkteco-mb360',
    sku: 'MB360-ID',
    name: 'Terminal Multibiométrico ZKTeco MB360-ID',
    brandId: 'zkteco',
    category: 'Cámaras',
    priceBs: 1320,
    image: '/assets/products/zkteco-mb360.png',
    summary:
      'Control de asistencia y acceso por rostro, huella digital, tarjeta RFID y contraseña en menos de 1 segundo.',
    includes: 'Terminal ZKTeco MB360, placa de montaje mural, fuente DC 12V 1.5A y cables.',
    specs: [
      { label: 'Capacidad', value: '1.500 rostros · 2.000 huellas · 2.000 tarjetas · 100.000 eventos' },
      { label: 'Pantalla', value: 'TFT a color de 2.8 pulgadas' },
      { label: 'Verificación', value: 'Menor a 1 segundo · Rostro, huella, RFID y PIN' },
      { label: 'Comunicación', value: 'TCP/IP y puerto USB-Host' },
      { label: 'Control de acceso', value: 'Salida 12V para cerradura eléctrica, botón de salida y alarma' },
      { label: 'Alimentación y Software', value: 'DC 12V 1.5A · Compatible con BioTime Pro y ZKTime.Net 3.0' },
      { label: 'Dimensiones y Peso', value: '167.5 × 148.8 × 32.2 mm · 380 gramos' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'zkteco-f18',
    sku: 'F18-ID',
    name: 'Lector Biométrico de Control de Acceso ZKTeco F18',
    brandId: 'zkteco',
    category: 'Cámaras',
    priceBs: 990,
    image: '/assets/products/zkteco-f18.png',
    summary:
      'Lector profesional de puerta con algoritmo ZKFinger v10.0, hasta 3.000 huellas, 5.000 tarjetas, Wiegand y TCP/IP.',
    includes: 'Terminal ZKTeco F18, placa trasera metálica, diodo de protección y conectores de relé.',
    specs: [
      { label: 'Capacidad Registros', value: '3.000 huellas · 5.000 tarjetas EM · 100.000 eventos' },
      { label: 'Sensor y Pantalla', value: 'Sensor óptico ZK de alta durabilidad · Pantalla TFT 2.4" color' },
      { label: 'Conectividad', value: 'TCP/IP, RS232/485, puerto USB-Host y entrada/salida Wiegand' },
      { label: 'Control de Acceso', value: 'Interfaz directa para cerradura eléctrica, sensor puerta y timbre' },
      { label: 'Alimentación y Medidas', value: 'DC 12V 3A · 80 × 183 × 42 mm · Software ZKAccess 3.5' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'zkteco-k40',
    sku: 'K40-PRO',
    name: 'Reloj Biométrico de Asistencia ZKTeco K40 con Batería Interna',
    brandId: 'zkteco',
    category: 'Cámaras',
    priceBs: 690,
    image: '/assets/products/zkteco-k40.jpg',
    summary:
      'Reloj marcador autónomo con reportes directos en Excel por USB (SSR), TCP/IP y batería interna ante cortes de luz.',
    includes: 'Terminal ZKTeco K40, soporte de pared, fuente DC 12V 1.5A y juego de tarugos.',
    specs: [
      { label: 'Capacidad', value: '1.000 huellas · 1.000 tarjetas RFID · 80.000 registros' },
      { label: 'Reportes Autónomos', value: 'Sistema SSR incorporado: descarga directa a Excel vía USB' },
      { label: 'Respaldo Eléctrico', value: 'Batería interna integrada para operar durante cortes de energía' },
      { label: 'Pantalla y Red', value: 'Pantalla TFT 2.8" · Puerto Ethernet TCP/IP y USB-Host' },
      { label: 'Dimensiones y Salida', value: '184 × 136 × 37.6 mm · Salida timbre programado / cerradura simple' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'zkteco-speedface-v5l',
    sku: 'SPEEDFACE-V5L',
    name: 'Terminal Biométrico Facial Visible Light ZKTeco SpeedFace-V5L',
    brandId: 'zkteco',
    category: 'Cámaras',
    priceBs: 2450,
    image: '/assets/products/zkteco-speedface-v5l.jpg',
    summary:
      'Reconocimiento facial sin contacto a distancia (hasta 2m) con cámara binocular WDR anti-suplantación y pantalla táctil de 5".',
    includes: 'Terminal ZKTeco SpeedFace-V5L, fuente 12V 3A, soporte mural y cables de acceso.',
    specs: [
      { label: 'Capacidad Masiva', value: '6.000 rostros · 6.000 huellas · 10.000 tarjetas · 200.000 logs' },
      { label: 'Pantalla y Cámara', value: 'Táctil IPS 5 pulgadas · Cámara doble 2MP WDR con detección de vida' },
      { label: 'Velocidad Facial', value: 'Reconocimiento Visible Light en <0.3 s hasta 2 metros con mascarilla' },
      { label: 'Interfaz y Protocolos', value: 'TCP/IP, Wi-Fi (opcional), RS485, Wiegand, ONVIF y SIP' },
      { label: 'Hardware', value: 'CPU Quad-Core 900MHz · 512MB RAM / 8GB Flash · Linux OS' },
    ],
    stockStatus: 'Stock limitado',
    warranty: '12 meses',
  },

  // ================= HP (5 productos) =================
  {
    id: 'hp-smart-tank-580',
    sku: '1F3Y2A',
    name: 'Impresora Multifuncional HP Smart Tank 580 Todo-en-Uno',
    brandId: 'hp',
    category: 'Electrodomésticos',
    priceBs: 1650,
    image: '/assets/products/hp-smart-tank-580.png',
    summary:
      'Imprime, copia y escanea con sistema de tanques originales de tinta, Wi-Fi Direct y app HP Smart.',
    includes: 'Impresora HP Smart Tank 580, botellas de tinta originales GT53 Negro y GT52 C/M/Y.',
    specs: [
      { label: 'Funciones', value: 'Impresión, copiado y escaneado a color' },
      { label: 'Velocidad ISO', value: 'Hasta 12 ppm negro / 5 ppm color (borrador 22/16 ppm)' },
      { label: 'Resolución óptima', value: 'Negro 1200 × 1200 ppp · Color hasta 4800 × 1200 dpi' },
      { label: 'Manejo de papel', value: 'Entrada hasta 100 hojas · Salida hasta 30 hojas' },
      { label: 'Ciclo mensual', value: 'Hasta 3.000 páginas (recomendado 400–800 págs/mes)' },
      { label: 'Conectividad', value: 'Wi-Fi 802.11b/g/n, Wi-Fi Direct, USB 2.0, Apple AirPrint' },
      { label: 'Insumos oficiales', value: 'Botellas HP GT53 (Negro 90 ml) y GT52 (C/M/Y 70 ml)' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses oficial HP',
    featured: true,
  },
  {
    id: 'hp-m111w',
    sku: '7MD68A',
    name: 'Impresora Láser Monocromática HP LaserJet M111w Wi-Fi',
    brandId: 'hp',
    category: 'Electrodomésticos',
    priceBs: 1290,
    image: '/assets/products/hp-m111w.png',
    summary:
      'La impresora láser más compacta de su categoría con 20 ppm en negro, Wi-Fi con restablecimiento automático y app HP Smart.',
    includes: 'Impresora HP LaserJet M111w, cartucho de tóner HP 150A inicial y cable de alimentación.',
    specs: [
      { label: 'Velocidad Láser', value: 'Hasta 20/21 ppm en negro (A4/Carta) · Primera página 8.5 s' },
      { label: 'Calidad y Ciclo', value: 'Hasta 600 × 600 ppp · Ciclo mensual hasta 8.000 páginas' },
      { label: 'Capacidad de papel', value: 'Bandeja entrada 150 hojas · Salida 100 hojas' },
      { label: 'Conectividad', value: 'Wi-Fi 802.11b/g/n autorrecuperable, Wi-Fi Direct, USB 2.0, AirPrint' },
      { label: 'Tóner oficial', value: 'Cartucho HP 150A (W1500A) · Diseño ultracompacto 346 × 189 × 159 mm' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses oficial HP',
  },
  {
    id: 'hp-deskjet-2875',
    sku: '588K0A',
    name: 'Impresora Multifuncional HP DeskJet Ink Advantage 2875 Wi-Fi',
    brandId: 'hp',
    category: 'Electrodomésticos',
    priceBs: 520,
    image: '/assets/products/hp-deskjet-2875.png',
    summary:
      'Todo-en-uno inalámbrica accesible para el hogar y estudio: imprime, copia y escanea desde el celular con HP Smart.',
    includes: 'Impresora HP DeskJet 2875, cartuchos HP 667 Negro y Tricolor iniciales y guía.',
    specs: [
      { label: 'Funciones 3 en 1', value: 'Impresión, copiado y escáner plano (1200 × 1200 ppp)' },
      { label: 'Velocidad ISO', value: '7.5 ppm en negro / 5.5 ppm a color · Color hasta 4800 × 1200 dpi' },
      { label: 'Manejo de papel', value: 'Entrada 60 hojas · Salida 25 hojas · Formatos A4, Carta y foto' },
      { label: 'Conectividad', value: 'Wi-Fi 802.11b/g/n con autorreparación, USB 2.0 y Apple AirPrint' },
      { label: 'Cartuchos compatibles', value: 'HP 667 Negro / Tricolor (y versiones de alto rendimiento XL)' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses oficial HP',
  },
  {
    id: 'hp-pavilion-14',
    sku: '14-DV-I5',
    name: 'Laptop HP Pavilion 14" Core i5 FHD Ultraligera',
    brandId: 'hp',
    category: 'Para dama',
    priceBs: 4250,
    image: '/assets/products/hp-pavilion-14.png',
    summary:
      'Pantalla 14" FHD IPS micro-borde, procesador Intel Core i5, 16 GB RAM, 512 GB SSD NVMe y Audio by B&O.',
    includes: 'Laptop HP Pavilion 14", cargador inteligente CA original y manual de usuario.',
    specs: [
      { label: 'Pantalla', value: '14" (35.6 cm) Full HD (1920 × 1080) IPS con micro-bordes' },
      { label: 'Procesador y Gráficos', value: 'Intel Core i5 (12ª Gen) · Gráficos Intel Iris Xe' },
      { label: 'Memoria y Almacenamiento', value: '16 GB RAM DDR4-3200 · 512 GB SSD M.2 NVMe PCIe' },
      { label: 'Puertos', value: '1× USB Type-C (10 Gbps, PD, DisplayPort), 2× USB-A (5 Gbps), HDMI 2.0' },
      { label: 'Audio y Cámara', value: 'Altavoces duales Audio by B&O · Cámara HD 720p' },
      { label: 'Sistema y Peso', value: 'Windows 11 Home · Batería 3 celdas 43 Wh · 1.41 kg' },
    ],
    stockStatus: 'Stock limitado',
    warranty: '12 meses oficial HP',
  },
  {
    id: 'hp-250-g9',
    sku: 'HP-250-G9-I5',
    name: 'Laptop Empresarial HP 250 G9 15.6" FHD Core i5 / Wi-Fi 6',
    brandId: 'hp',
    category: 'Para dama',
    priceBs: 3890,
    image: '/assets/products/hp-250-g9.png',
    summary:
      'Diseño plateado delgado y liviano de 15.6" con teclado numérico completo, USB-C, RJ-45, HDMI y conectividad Wi-Fi 6.',
    includes: 'Laptop HP 250 G9 15.6", cargador AC original HP 45W y documentación.',
    specs: [
      { label: 'Pantalla', value: '15.6" (39.6 cm) Full HD (1920 × 1080) antirreflejo bisel angosto' },
      { label: 'Procesador y Memoria', value: 'Intel Core i5-1235U (12ª Gen) · 8/16 GB RAM DDR4-3200' },
      { label: 'Almacenamiento', value: '512 GB SSD PCIe NVMe M.2 de alta velocidad' },
      { label: 'Puertos completos', value: '1× USB-C, 2× USB-A, HDMI 1.4b, RJ-45 Ethernet y lector SD' },
      { label: 'Red y Seguridad', value: 'Wi-Fi 6 (802.11ax), Bluetooth 5.2, TPM 2.0 y peso de 1.74 kg' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses oficial HP',
  },

  // ================= TARGUS (5 productos) =================
  {
    id: 'targus-newport',
    sku: 'TBB600GL',
    name: 'Mochila Convertible 2 en 1 Targus Newport 15" (Para Dama)',
    brandId: 'targus',
    category: 'Para dama',
    priceBs: 520,
    image: '/assets/products/targus-newport.png',
    summary:
      'Diseño convertible de bolso tote a mochila con tirantes ocultables, nylon twill repelente al agua y bolsillo anti-robo.',
    includes: 'Bolso/Mochila Targus Newport Convertible original con herrajes metálicos.',
    specs: [
      { label: 'Compatibilidad', value: 'Laptops hasta 15" / MacBook 16" + Tablet 12.9"' },
      { label: 'Compartimento laptop', value: '35.9 × 24.7 cm acolchado protector' },
      { label: 'Dimensiones externas', value: '32.5 × 12 × 40 cm · Capacidad 12 Litros' },
      { label: 'Materiales', value: 'Nylon twill de alta densidad repelente al agua + detalles cuero sintético' },
      { label: 'Versatilidad', value: 'Tirantes acolchados ocultables para uso como bolso tote' },
      { label: 'Seguridad y Peso', value: 'Bolsillo trasero oculto para teléfono/pasaporte · 0.60 kg' },
    ],
    stockStatus: 'En stock',
    warranty: 'Garantía oficial Targus',
    featured: true,
  },
  {
    id: 'targus-mobile-vip',
    sku: 'TSB914EU',
    name: 'Mochila Ejecutiva Targus Mobile ViP 15.6" SafePort',
    brandId: 'targus',
    category: 'Para dama',
    priceBs: 640,
    image: '/assets/products/targus-vip.png',
    summary:
      'Mochila estructurada vertical con suspensión SafePort® Sling, base impermeable y compartimentos ejecutivos.',
    includes: 'Mochila Targus Mobile ViP original para laptops de 12" a 15.6".',
    specs: [
      { label: 'Compatibilidad', value: 'Cuna Multi-Fit ajustable para laptops de 12" a 15.6"' },
      { label: 'Protección impactos', value: 'Sistema SafePort® Sling que suspende el equipo' },
      { label: 'Dimensiones externas', value: '33 × 23 × 52 cm · Capacidad 20–21 Litros' },
      { label: 'Material y Base', value: 'Poli/PU ligero con base impermeable y estructura vertical' },
      { label: 'Organización y Peso', value: 'Estación de trabajo, bolsillo tablet y correa trolley · 1.51 kg' },
    ],
    stockStatus: 'En stock',
    warranty: 'Garantía oficial Targus',
  },
  {
    id: 'targus-cypress-hero',
    sku: 'TBB58602GL',
    name: 'Mochila Targus Cypress Hero EcoSmart 15.6" (26 Botellas PET)',
    brandId: 'targus',
    category: 'Para dama',
    priceBs: 495,
    image: '/assets/products/targus-cypress-hero.jpg',
    summary:
      'Fabricada con tejido ecológico reciclado de 26 botellas PET, compartimento independiente acolchado para laptop y 21L de capacidad.',
    includes: 'Mochila Targus Cypress Hero EcoSmart gris jaspeado original.',
    specs: [
      { label: 'Compatibilidad', value: 'Laptops hasta 15.6" en compartimento acolchado dedicado' },
      { label: 'Sostenibilidad EcoSmart', value: 'Tejido 300D reciclado equivalente a 26 botellas de agua PET' },
      { label: 'Capacidad y Medidas', value: '21 Litros · 31.5 × 15 × 48.5 cm · Peso liviano 0.90 kg' },
      { label: 'Ergonomía y Viaje', value: 'Panel trasero acolchado ventilado + banda para maleta trolley' },
      { label: 'Organización', value: 'Bolsillo frontal rápido + estación interior con cierre' },
    ],
    stockStatus: 'En stock',
    warranty: 'Garantía oficial Targus',
  },
  {
    id: 'targus-geolite-essentials',
    sku: 'TSB960GL',
    name: 'Mochila Ultraligera Targus GeoLite Essentials 14"–15.6"',
    brandId: 'targus',
    category: 'Para dama',
    priceBs: 345,
    image: '/assets/products/targus-geolite.jpg',
    summary:
      'Silueta delgada y ultraligera (solo 530 g) con tejido Dobby repelente al agua, divisores interiores y respaldo transpirable.',
    includes: 'Mochila Targus GeoLite EcoSmart Essentials original.',
    specs: [
      { label: 'Compatibilidad', value: 'Portátiles de 14" hasta 15.6"–16" con divisor acolchado' },
      { label: 'Peso Ultraligero', value: 'Solo 0.53 kg para máxima comodidad diaria' },
      { label: 'Dimensiones', value: '33 × 16.5 × 43.2 cm · Acabado geométrico moderno' },
      { label: 'Resistencia', value: 'Poliéster repelente al agua + tirantes contorneados acolchados' },
      { label: 'Extras', value: 'Bolsillo frontal con cremallera y asa superior de agarre suave' },
    ],
    stockStatus: 'En stock',
    warranty: 'Garantía oficial Targus',
  },
  {
    id: 'targus-chill-mat',
    sku: 'AWE55EU',
    name: 'Base Enfriadora Targus Lap Chill Mat Doble Ventilador USB',
    brandId: 'targus',
    category: 'Para dama',
    priceBs: 240,
    image: '/assets/products/targus-chill-mat.jpg',
    summary:
      'Soporte térmico ergonómico para laptops hasta 17" con doble ventilador silencioso alimentado por USB y base suave de neopreno.',
    includes: 'Base enfriadora Targus Lap Chill Mat con cable USB integrado.',
    specs: [
      { label: 'Compatibilidad', value: 'Laptops y notebooks de hasta 17 pulgadas' },
      { label: 'Sistema de enfriamiento', value: 'Doble ventilador silencioso de 1.500–1.900 RPM por USB' },
      { label: 'Material y Confort', value: 'Malla ventilada superior + base ergonómica de neopreno suave' },
      { label: 'Dimensiones y Peso', value: '38 × 31.9 × 5.4 cm · 0.95 kg · Topes antideslizantes' },
    ],
    stockStatus: 'En stock',
    warranty: 'Garantía oficial Targus',
  },

  // ================= SENTINELA ELETRÔNICOS (6 productos) =================
  {
    id: 'sentinela-cv1012',
    sku: 'CV1012',
    name: 'Cargador Automático Inteligente Sentinela 10A 12V (CV1012)',
    brandId: 'sentinela',
    category: 'Herramientas',
    priceBs: 450,
    image: '/assets/products/sentinela-cv1012.png',
    summary:
      'Cargador bivolt de 10A 12V con voltímetro digital, carga lenta/rápida automática y flotación para baterías 12–70Ah.',
    includes: 'Cargador Sentinela CV1012 con pinzas aisladas rojo/negro y cable de alimentación.',
    specs: [
      { label: 'Entrada y Salida', value: 'Bivolt selector (127V / 220V) · Salida 10A en 12V (200W)' },
      { label: 'Baterías compatibles', value: '12 Ah a 70 Ah (SLI, EFB, VRLA, AGM y Gel)' },
      { label: 'Sistema inteligente', value: 'Alterna carga rápida/lenta y entra en flotación automática' },
      { label: 'Protecciones', value: 'Inversión de polaridad (LED aviso), cortocircuito y no daña inyección' },
      { label: 'Dimensiones y Peso', value: '16.3 × 16.5 × 11.2 cm · 3 kg · No requiere puesta a tierra' },
    ],
    stockStatus: 'En stock',
    warranty: '24 meses oficial Sentinela',
  },
  {
    id: 'sentinela-cv2012',
    sku: 'CV2012',
    name: 'Cargador Inteligente Sentinela 20A 12V con Auxiliar 240A',
    brandId: 'sentinela',
    category: 'Herramientas',
    priceBs: 680,
    image: '/assets/products/sentinela-cv2012.png',
    summary:
      'Cargador profesional de 20A 12V con auxiliar de partida pico 240A, voltímetro digital y flotación automática.',
    includes: 'Cargador Sentinela CV2012, pinzas reforzadas de alta corriente y manual técnico.',
    specs: [
      { label: 'Salida y Auxiliar', value: '20 Amperes en 12V (400W) · Auxiliar de partida pico 240A' },
      { label: 'Entrada AC', value: 'Bivolt con llave selectora (127V / 220V) · Onda completa' },
      { label: 'Baterías recomendadas', value: '40 Ah hasta 150 Ah (autos, camionetas, SUVs y agro)' },
      { label: 'Monitoreo y Seguridad', value: 'Voltímetro digital + protección total contra inversión y corto' },
      { label: 'Dimensiones y Peso', value: '16.5 × 16.3 × 11.2 cm · 4 kg' },
    ],
    stockStatus: 'En stock',
    warranty: '24 meses oficial Sentinela',
  },
  {
    id: 'sentinela-cv3512',
    sku: 'CV3512',
    name: 'Cargador Inteligente Sentinela 35A 12V con Auxiliar 240A',
    brandId: 'sentinela',
    category: 'Herramientas',
    priceBs: 920,
    image: '/assets/products/sentinela-cv3512.webp',
    summary:
      'Alta capacidad de 35A (700W) para baterías de 42Ah a 180Ah con voltímetro digital, auxiliar de arranque 240A y flotación.',
    includes: 'Cargador Sentinela CV3512, pinzas de cobre reforzadas rojo/negro y manual.',
    specs: [
      { label: 'Salida y Potencia', value: '35 Amperes en 12V (700W) · Auxiliar de partida pico 240A' },
      { label: 'Baterías recomendadas', value: '42 Ah hasta 180 Ah (camiones livianos, maquinaria y taller)' },
      { label: 'Alimentación AC', value: 'Bivolt manual (127V / 220V) · Carga lenta/rápida automática' },
      { label: 'Flotación Inteligente', value: 'Corta en 13,8V carga completa sin hervir ni dañar placas' },
      { label: 'Protecciones', value: 'LED aviso de polo invertido, cortocircuito y sobrecalentamiento' },
    ],
    stockStatus: 'En stock',
    warranty: '24 meses oficial Sentinela',
  },
  {
    id: 'sentinela-brizzamar',
    sku: 'BRIZZAMAR-B',
    name: 'Purificador Biológico de Aire Sentinela Brizzamar',
    brandId: 'sentinela',
    category: 'Electrodomésticos',
    priceBs: 390,
    image: '/assets/products/sentinela-brizzamar.webp',
    summary:
      'Ozonizador e ionizador silencioso sin filtros ni repuestos para ambientes de hasta 30 m² (1.5W de consumo).',
    includes: 'Purificador Brizzamar portátil y fuente bivolt automática con cable de 1.80 m.',
    specs: [
      { label: 'Cobertura', value: 'Ambientes hasta 30 m² (80 a 90 m³)' },
      { label: 'Generación de Ozono', value: '0,5 mg/h (concentración segura 0,01 a 0,02 ppm)' },
      { label: 'Consumo y Voltaje', value: '1,5W · Bivolt automático (127V / 220V)' },
      { label: 'Tecnología limpia', value: 'Sin ventilador, silencioso, sin filtros ni refiles de agua' },
      { label: 'Acción biológica', value: 'Reduce ácaros, moho, hongos, bacterias y malos olores' },
      { label: 'Dimensiones y Peso', value: '14 × 12.5 × 10 cm · ~450 g' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses oficial Sentinela',
  },
  {
    id: 'sentinela-30km-bva',
    sku: 'ST-30KM-BVA',
    name: 'Eletrificador de Cerca Rural Sentinela 30Km BVA Bivolt',
    brandId: 'sentinela',
    category: 'Motores',
    priceBs: 490,
    image: '/assets/products/sentinela-eletrificador.webp',
    summary:
      'Energizador bivolt automático (127V–220V) de 2,5 Joules para cercas rurales de hasta 30 km con bajo consumo.',
    includes: 'Eletrificador Sentinela 30Km BVA y bornes identificados Terra / Cerca.',
    specs: [
      { label: 'Alcance en cerca', value: 'Hasta 30 km de alambre (condiciones estándar)' },
      { label: 'Energía acumulada', value: '2,5 Joules' },
      { label: 'Tensión de red', value: 'Bivolt Automático 127V – 220V (50/60 Hz)' },
      { label: 'Consumo de energía', value: '0,32W en 127V / 0,90W en 220V' },
      { label: 'Seguridad y Normativa', value: 'Certificación INMETRO / ICC · Bornes Terra y Cerca aislados' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses oficial Sentinela',
  },
  {
    id: 'sentinela-lb-50km',
    sku: 'LB-50KM-BVA',
    name: 'Eletrificador Rural Híbrido Sentinela LB 50Km BVA (Red + Batería 12V)',
    brandId: 'sentinela',
    category: 'Motores',
    priceBs: 695,
    image: '/assets/products/sentinela-50km.png',
    summary:
      'Energizador híbrido de 4 Joules para cercas de hasta 50 km que opera conectado a 127/220V o directamente a batería 12V.',
    includes: 'Eletrificador Sentinela LB 50Km BVA con enchufe AC y pinzas para batería 12V integradas.',
    specs: [
      { label: 'Alimentación Híbrida', value: 'Red eléctrica 127V–220V automático (50/60Hz) o Batería 12V' },
      { label: 'Energía y Salida', value: '4,0 Joules acumulados · 7.500V a 9.000V pulsativos' },
      { label: 'Cobertura Rural', value: 'Hasta 50 km comerciales (~8.600 metros lineales efectivos)' },
      { label: 'Ultra bajo consumo', value: '0,92W (127V) / 2,00W (220V) / 50 mA·h en batería 12V' },
      { label: 'Protección y Norma', value: 'Carcasa IPX4 resistente · Certificación ICC / INMETRO' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses oficial Sentinela',
  },

  // ================= IGECAST (5 productos) =================
  {
    id: 'igecast-fio-250m',
    sku: 'IG-FIO-250M',
    name: 'Hilo Electroplástico iGECAST Acero Inox Rollo 250m',
    brandId: 'igecast',
    category: 'Motores',
    priceBs: 195,
    image: '/assets/products/igecast-fio.jpg',
    summary:
      'Rollo de 250 metros con hebras conductoras de acero inoxidable y polímero azul de alta visibilidad con filtro UV.',
    includes: 'Carrete de 250 metros continuos listo para instalar en aisladores.',
    specs: [
      { label: 'Longitud del rollo', value: '250 metros continuos' },
      { label: 'Conductores', value: 'Filamentos de acero inoxidable anticorrosivo integrados' },
      { label: 'Protección solar', value: 'Polietileno virgen aditivado contra radiación UV' },
      { label: 'Aplicación', value: 'Cercas eléctricas perimetrales rurales y manejo de potreros' },
    ],
    stockStatus: 'En stock',
    warranty: '6 meses',
  },
  {
    id: 'igecast-fio-aluminio-500m',
    sku: '006.00385',
    name: 'Hilo Electroplástico iGECAST Cerca&Fio Agro Aluminio 500m (09×06)',
    brandId: 'igecast',
    category: 'Motores',
    priceBs: 460,
    image: '/assets/products/igecast-fio-aluminio.png',
    summary:
      'Carrete de 500 metros con 9 filamentos plásticos Anti-UV de doble torsión y 6 conductores de aluminio puro de alta conductividad.',
    includes: 'Carrete plástico de 500 metros Cerca&Fio Agro Premium 09×06.',
    specs: [
      { label: 'Estructura 09×06', value: '9 filamentos polietileno virgen + 6 hilos de Aluminio Premium' },
      { label: 'Longitud y Diámetro', value: 'Carrete 500 metros continuos · Diámetro aprox. 3,5 mm' },
      { label: 'Conductividad superior', value: 'Baja resistencia óhmica: mayor alcance sin caídas de voltaje' },
      { label: 'Resistencia climática', value: 'Doble torsión (evita agua) + aditivo Anti-UV y cero oxidación' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'igecast-kit-30km',
    sku: 'IG-KIT-30KM',
    name: 'Kit Cerca Eléctrica Rural iGECAST 250m + Eletrificador LB 30Km',
    brandId: 'igecast',
    category: 'Motores',
    priceBs: 690,
    image: '/assets/products/igecast-kit.png',
    summary:
      'Combo completo para potrero: 1 rollo de hilo electroplástico Aluminio Premium 250m más energizador híbrido LB 30Km BVA (127/220V y 12V).',
    includes: 'Rollo Cerca&Fio Agro 250m Aluminio + Eletrificador híbrido LB 30Km BVA con pinzas y cable AC.',
    specs: [
      { label: 'Energizador incluido', value: 'LB 30Km BVA híbrido (127V/220V o batería 12V) · 3,0J' },
      { label: 'Conductor incluido', value: '250 metros Cerca&Fio Agro Aluminio Premium Anti-UV' },
      { label: 'Consumo eléctrico', value: '0,32W (127V) / 0,90W (220V) para operación continua económica' },
      { label: 'Uso recomendado', value: 'División de piquetes, pastoreo rotativo y contención de ganado' },
    ],
    stockStatus: 'En stock',
    warranty: '12 meses',
  },
  {
    id: 'igecast-isolador-castanha',
    sku: 'IG-CAST-50',
    name: 'Aislador Tipo Castanha Extra-Fuerte iGECAST Anti-UV 45kV (Pack ×50)',
    brandId: 'igecast',
    category: 'Motores',
    priceBs: 145,
    image: '/assets/products/igecast-castanha.png',
    summary:
      'Aislador terminal para estiramiento y esquinas en cercas rurales de alta tensión, soporta hasta 45.000V y 250 kg de tracción.',
    includes: 'Paquete por 50 unidades de aislador tipo castanha extra-fuerte color negro.',
    specs: [
      { label: 'Aislamiento eléctrico', value: 'Soporta alta tensión de hasta 45 kV (45.000 Voltios)' },
      { label: 'Resistencia mecánica', value: 'Soporta tracción de tensado de hasta 250 kg sin deformarse' },
      { label: 'Material y Protección', value: 'Polipropileno de alta ingeniería con aditivo Anti-UV' },
      { label: 'Dimensiones unitarias', value: '65 mm × 40 mm · 20 g c/u · Pack por 50 unidades' },
    ],
    stockStatus: 'En stock',
    warranty: '6 meses',
  },
  {
    id: 'igecast-isolador-roldana',
    sku: 'IG-ROLD-100',
    name: 'Aislador Tipo Roldana iGECAST para Cerca Eléctrica (Pack ×100)',
    brandId: 'igecast',
    category: 'Motores',
    priceBs: 165,
    image: '/assets/products/igecast-roldana.jpg',
    summary:
      'Aisladores intermedios tipo roldana en polipropileno con filtro UV para guiar hilos o alambre galvanizado en postes y estacas.',
    includes: 'Bolsa por 100 unidades de aislador tipo roldana iGECAST.',
    specs: [
      { label: 'Presentación', value: 'Pack por 100 unidades de alta durabilidad' },
      { label: 'Material', value: 'Polipropileno virgen inyectado con protección contra rayos UV' },
      { label: 'Compatibilidad', value: 'Hilo electroplástico, cinta y alambre liso galvanizado' },
      { label: 'Función', value: 'Guía y aísla el conductor en postes intermedios evitando fuga de corriente' },
    ],
    stockStatus: 'En stock',
    warranty: '6 meses',
  },
];

export function formatBs(amount: number): string {
  return `${Math.round(amount).toLocaleString('es-BO')} Bs`;
}
