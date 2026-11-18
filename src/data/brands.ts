import type { CategoryId } from './catalog';

export type BrandId =
  | 'sentinela'
  | 'intelbras'
  | 'zkteco'
  | 'hp'
  | 'tolsen'
  | 'targus'
  | 'igecast'
  | 'imou'
  | 'aurora'
  | 'amazon'
  | 'azdome'
  | 'ajax'
  | 'ackerland'
  | 'blackview'
  | 'baofeng'
  | 'boya'
  | 'cofem'
  | 'cambium'
  | 'canon'
  | 'dahua'
  | 'dimax'
  | 'dt3'
  | 'dell'
  | 'dreier'
  | 'drilo'
  | 'dsppa'
  | 'ditec'
  | 'elsys'
  | 'enabot'
  | 'forza'
  | 'fire-lite'
  | 'fiberhome'
  | 'garen'
  | 'growatt'
  | 'grandstream'
  | 'genesis'
  | 'havit'
  | 'huawei-ekit'
  | 'hyxipower'
  | 'huawei'
  | 'harman-kardon'
  | 'hytera'
  | 'hitachi'
  | 'itc'
  | 'inim'
  | 'ibernex'
  | 'jfl'
  | 'jinko-solar'
  | 'ja-solar'
  | 'jbl'
  | 'kocom'
  | 'kingsons'
  | 'lenkeng'
  | 'mikrotik'
  | 'mercusys'
  | 'maono'
  | 'mimosa'
  | 'maxell'
  | 'mcdi'
  | 'netac'
  | 'notifier'
  | 'orientek'
  | 'omada'
  | 'paradox'
  | 'qnap'
  | 'ruijie'
  | 'rf-elements'
  | 'reyee'
  | 'seagate'
  | 'sentek'
  | 'safewell'
  | 'sonoff'
  | 'scanavini'
  | 'system-sensor'
  | 'tp-link'
  | 'toshiba'
  | 'transformers'
  | 'togo-power'
  | 'tapo'
  | 'ugreen'
  | 'ubiquiti'
  | 'uni-t'
  | 'v-sol'
  | 'voniko'
  | 'vicom'
  | 'wd'
  | 'wi-tek'
  | 'winland'
  | 'yaber'
  | 'yealink'
  | 'yeastar';

export interface BrandInfo {
  id: BrandId;
  name: string;
  logo: string;
  category: CategoryId;
  specialty: string;
  letter: string;
  featured?: boolean;
}

export const ALL_BRANDS: BrandInfo[] = [
  // ================= 8 MARCAS DESTACADAS CON CATÁLOGO ACTIVO =================
  {
    id: 'sentinela',
    name: 'Sentinela Eletrônicos',
    logo: '/assets/brands/sentinela.png',
    category: 'Herramientas',
    specialty: 'Cargadores inteligentes, eletrificadores rurales y purificadores',
    letter: 'S',
    featured: true,
  },
  {
    id: 'intelbras',
    name: 'Intelbras',
    logo: '/assets/brands/intelbras.png',
    category: 'Cámaras',
    specialty: 'CCTV, cerraduras digitales, porteros, motores y cercas eléctricas',
    letter: 'I',
    featured: true,
  },
  {
    id: 'zkteco',
    name: 'ZKTeco',
    logo: '/assets/brands/zkteco.png',
    category: 'Cámaras',
    specialty: 'Control biométrico facial, huella digital y asistencia',
    letter: 'Z',
    featured: true,
  },
  {
    id: 'hp',
    name: 'HP',
    logo: '/assets/brands/hp.png',
    category: 'Electrodomésticos',
    specialty: 'Impresión Smart Tank, LaserJet, DeskJet y laptops',
    letter: 'H',
    featured: true,
  },
  {
    id: 'tolsen',
    name: 'TOLSEN',
    logo: '/assets/brands/tolsen.png',
    category: 'Herramientas',
    specialty: 'Hidrolavadoras, taladros, rotomartillos, amoladoras y soldadoras industriales',
    letter: 'T',
    featured: true,
  },
  {
    id: 'targus',
    name: 'Targus',
    logo: '/assets/brands/targus.png',
    category: 'Para dama',
    specialty: 'Mochilas convertibles, ejecutivas EcoSmart y bases enfriadoras',
    letter: 'T',
    featured: true,
  },
  {
    id: 'igecast',
    name: 'iGECAST',
    logo: '/assets/brands/igecast.png',
    category: 'Motores',
    specialty: 'Hilos electroplásticos, aisladores Anti-UV y kits rurales',
    letter: 'I',
    featured: true,
  },
  {
    id: 'imou',
    name: 'IMOU',
    logo: '/assets/brands/imou.png',
    category: 'Cámaras',
    specialty: 'Cámaras inteligentes Wi-Fi 360°, IA y exterior IP66/IP67',
    letter: 'I',
    featured: true,
  },

  // ================= DIRECTORIO COMPLETO A–Z (83 MARCAS ADICIONALES) =================
  {
    id: 'aurora',
    name: 'AURORA Display',
    logo: '/assets/brands/aurora.png',
    category: 'Audio / IT',
    specialty: 'Pantallas digitales, señalización LED y monitores comerciales',
    letter: 'A',
  },
  {
    id: 'amazon',
    name: 'Amazon',
    logo: '/assets/brands/amazon.png',
    category: 'Electrodomésticos',
    specialty: 'Smart TVs Fire TV HD/4K/QLED, Fire TV Stick 4K Max y Echo Alexa',
    letter: 'A',
  },
  {
    id: 'azdome',
    name: 'AZDOME',
    logo: '/assets/brands/azdome.png',
    category: 'Cámaras',
    specialty: 'Cámaras vehiculares DashCam 4K con GPS y visión nocturna',
    letter: 'A',
  },
  {
    id: 'ajax',
    name: 'AJAX',
    logo: '/assets/brands/ajax.png',
    category: 'Cámaras',
    specialty: 'Alarmas inalámbricas de grado profesional y detección perimetral',
    letter: 'A',
  },
  {
    id: 'ackerland',
    name: 'Ackerland',
    logo: '/assets/brands/ackerland.png',
    category: 'Herramientas',
    specialty: 'Indumentaria de trabajo, protección y equipamiento industrial',
    letter: 'A',
  },
  {
    id: 'blackview',
    name: 'Blackview',
    logo: '/assets/brands/blackview.png',
    category: 'Audio / IT',
    specialty: 'Mini PCs Windows 11 Pro, tablets resistentes, laptops y móviles rugerizados',
    letter: 'B',
  },
  {
    id: 'baofeng',
    name: 'Baofeng',
    logo: '/assets/brands/baofeng.png',
    category: 'Redes',
    specialty: 'Radios transceptores VHF/UHF de largo alcance',
    letter: 'B',
  },
  {
    id: 'boya',
    name: 'BOYA',
    logo: '/assets/brands/boya.png',
    category: 'Audio / IT',
    specialty: 'Micrófonos inalámbricos, solapa y grabación profesional',
    letter: 'B',
  },
  {
    id: 'cofem',
    name: 'Cofem',
    logo: '/assets/brands/cofem.png',
    category: 'Cámaras',
    specialty: 'Sistemas certificados de detección y alarma contra incendios',
    letter: 'C',
  },
  {
    id: 'cambium',
    name: 'Cambium Networks',
    logo: '/assets/brands/cambium.png',
    category: 'Redes',
    specialty: 'Radioenlaces punto a punto y Wi-Fi empresarial de alto tráfico',
    letter: 'C',
  },
  {
    id: 'canon',
    name: 'Canon',
    logo: '/assets/brands/canon.png',
    category: 'Electrodomésticos',
    specialty: 'Impresoras multifuncionales, escáneres y fotografía',
    letter: 'C',
  },
  {
    id: 'dahua',
    name: 'Dahua Technology',
    logo: '/assets/brands/dahua.png',
    category: 'Cámaras',
    specialty: 'Videovigilancia HDCVI, cámaras IP WizSense, NVR y biometría',
    letter: 'D',
  },
  {
    id: 'dimax',
    name: 'Dimax',
    logo: '/assets/brands/dimax.png',
    category: 'Motores',
    specialty: 'Cableado técnico, canalización y accesorios eléctricos',
    letter: 'D',
  },
  {
    id: 'dt3',
    name: 'DT3',
    logo: '/assets/brands/dt3.png',
    category: 'Audio / IT',
    specialty: 'Sillas ergonómicas de oficina, gaming y mobiliario',
    letter: 'D',
  },
  {
    id: 'dell',
    name: 'Dell',
    logo: '/assets/brands/dell.png',
    category: 'Audio / IT',
    specialty: 'PCs OptiPlex, Vostro, All-in-One Inspiron y laptops Latitude corporativas',
    letter: 'D',
  },
  {
    id: 'dreier',
    name: 'Dreier',
    logo: '/assets/brands/dreier.png',
    category: 'Herramientas',
    specialty: 'Ropa técnica y equipamiento de seguridad industrial',
    letter: 'D',
  },
  {
    id: 'drilo',
    name: 'Drilo',
    logo: '/assets/brands/drilo.png',
    category: 'Herramientas',
    specialty: 'Elementos de fijación, anclaje y montaje profesional',
    letter: 'D',
  },
  {
    id: 'dsppa',
    name: 'DSPPA',
    logo: '/assets/brands/dsppa.png',
    category: 'Audio / IT',
    specialty: 'Audio ambiental comercial, amplificadores PA y megafonía',
    letter: 'D',
  },
  {
    id: 'ditec',
    name: 'Ditec',
    logo: '/assets/brands/ditec.png',
    category: 'Motores',
    specialty: 'Automatizadores para portones corredizos, batientes y accesos',
    letter: 'D',
  },
  {
    id: 'elsys',
    name: 'ELSYS',
    logo: '/assets/brands/elsys.png',
    category: 'Redes',
    specialty: 'Conectividad rural 4G, telefonía y receptores satelitales',
    letter: 'E',
  },
  {
    id: 'enabot',
    name: 'Enabot',
    logo: '/assets/brands/enabot.png',
    category: 'Cámaras',
    specialty: 'Cámaras robot móviles inteligentes para hogar y mascotas',
    letter: 'E',
  },
  {
    id: 'forza',
    name: 'Forza',
    logo: '/assets/brands/forza.png',
    category: 'Energía Solar',
    specialty: 'UPS interactivos, reguladores de voltaje y protección eléctrica',
    letter: 'F',
  },
  {
    id: 'fire-lite',
    name: 'Fire-Lite by Honeywell',
    logo: '/assets/brands/fire-lite.png',
    category: 'Cámaras',
    specialty: 'Paneles direccionables y detectores contra incendios',
    letter: 'F',
  },
  {
    id: 'fiberhome',
    name: 'FiberHome',
    logo: '/assets/brands/fiberhome.png',
    category: 'Redes',
    specialty: 'Soluciones GPON, OLT, ONT y redes de fibra óptica FTTH',
    letter: 'F',
  },
  {
    id: 'garen',
    name: 'Garen',
    logo: '/assets/brands/garen.png',
    category: 'Motores',
    specialty: 'Motores rápidos para portones automáticos y barreras vehiculares',
    letter: 'G',
  },
  {
    id: 'growatt',
    name: 'Growatt',
    logo: '/assets/brands/growatt.png',
    category: 'Energía Solar',
    specialty: 'Inversores solares fotovoltaicos e híbridos con baterías',
    letter: 'G',
  },
  {
    id: 'grandstream',
    name: 'Grandstream',
    logo: '/assets/brands/grandstream.png',
    category: 'Redes',
    specialty: 'Telefonía IP, centrales PBX, Wi-Fi empresarial y switches',
    letter: 'G',
  },
  {
    id: 'genesis',
    name: 'Genesis',
    logo: '/assets/brands/genesis.png',
    category: 'Energía Solar',
    specialty: 'Baterías selladas de respaldo y almacenamiento eléctrico',
    letter: 'G',
  },
  {
    id: 'havit',
    name: 'HAVIT',
    logo: '/assets/brands/havit.png',
    category: 'Audio / IT',
    specialty: 'Audífonos inalámbricos, parlantes Bluetooth y periféricos',
    letter: 'H',
  },
  {
    id: 'huawei-ekit',
    name: 'HUAWEI eKit',
    logo: '/assets/brands/huawei-ekit.png',
    category: 'Redes',
    specialty: 'Access points Wi-Fi 6, switches gestionables e IdeaHub para pymes',
    letter: 'H',
  },
  {
    id: 'hyxipower',
    name: 'HYXiPOWER',
    logo: '/assets/brands/hyxipower.png',
    category: 'Energía Solar',
    specialty: 'Microinversores solares inteligentes y almacenamiento residencial',
    letter: 'H',
  },
  {
    id: 'huawei',
    name: 'HUAWEI',
    logo: '/assets/brands/huawei.png',
    category: 'Energía Solar',
    specialty: 'Inversores FusionSolar, redes corporativas y tecnología cloud',
    letter: 'H',
  },
  {
    id: 'harman-kardon',
    name: 'Harman Kardon',
    logo: '/assets/brands/harman-kardon.png',
    category: 'Audio / IT',
    specialty: 'Altavoces de alta fidelidad y audio acústico de diseño',
    letter: 'H',
  },
  {
    id: 'hytera',
    name: 'Hytera',
    logo: '/assets/brands/hytera.png',
    category: 'Redes',
    specialty: 'Radiocomunicación digital DMR, PoC y despacho profesional',
    letter: 'H',
  },
  {
    id: 'hitachi',
    name: 'Hitachi',
    logo: '/assets/brands/hitachi.png',
    category: 'Herramientas',
    specialty: 'Hidrolavadoras de alta presión, Smart TVs 4K/Android TV y herramientas',
    letter: 'H',
  },
  {
    id: 'itc',
    name: 'ITC',
    logo: '/assets/brands/itc.png',
    category: 'Audio / IT',
    specialty: 'Audio profesional IP, sistemas de conferencias y megafonía',
    letter: 'I',
  },
  {
    id: 'inim',
    name: 'INIM',
    logo: '/assets/brands/inim.png',
    category: 'Cámaras',
    specialty: 'Sistemas avanzados de intrusión, domótica e incendio',
    letter: 'I',
  },
  {
    id: 'ibernex',
    name: 'ibernex',
    logo: '/assets/brands/ibernex.png',
    category: 'Redes',
    specialty: 'Sistemas de comunicación hospitalaria y llamada asistencial',
    letter: 'I',
  },
  {
    id: 'jfl',
    name: 'JFL Alarmes',
    logo: '/assets/brands/jfl.png',
    category: 'Cámaras',
    specialty: 'Centrales de alarma, electrificadores de cerca y sensores',
    letter: 'J',
  },
  {
    id: 'jinko-solar',
    name: 'JinKo Solar',
    logo: '/assets/brands/jinko-solar.png',
    category: 'Energía Solar',
    specialty: 'Paneles solares monocristalinos Tiger Neo de alta eficiencia',
    letter: 'J',
  },
  {
    id: 'ja-solar',
    name: 'JA Solar',
    logo: '/assets/brands/ja-solar.png',
    category: 'Energía Solar',
    specialty: 'Módulos fotovoltaicos PERC y bifaciales para sistemas solares',
    letter: 'J',
  },
  {
    id: 'jbl',
    name: 'JBL',
    logo: '/assets/brands/jbl.png',
    category: 'Audio / IT',
    specialty: 'Parlantes portátiles, barras de sonido, audífonos y audio PA',
    letter: 'J',
  },
  {
    id: 'kocom',
    name: 'KOCOM',
    logo: '/assets/brands/kocom.png',
    category: 'Electrodomésticos',
    specialty: 'Videoporteros a color e intercomunicadores para edificios',
    letter: 'K',
  },
  {
    id: 'kingsons',
    name: 'KINGSONS',
    logo: '/assets/brands/kingsons.png',
    category: 'Para dama',
    specialty: 'Mochilas impermeables, ejecutivas y porta-laptops',
    letter: 'K',
  },
  {
    id: 'lenkeng',
    name: 'LENKENG',
    logo: '/assets/brands/lenkeng.png',
    category: 'Audio / IT',
    specialty: 'Extensores HDMI sobre UTP/IP, matrices y splitters 4K',
    letter: 'L',
  },
  {
    id: 'mikrotik',
    name: 'MikroTik',
    logo: '/assets/brands/mikrotik.png',
    category: 'Redes',
    specialty: 'Routers RouterOS, switches CRS, antenas y enlaces WISP',
    letter: 'M',
  },
  {
    id: 'mercusys',
    name: 'MERCUSYS',
    logo: '/assets/brands/mercusys.png',
    category: 'Redes',
    specialty: 'Routers Wi-Fi, sistemas Mesh Halo y repetidores domésticos',
    letter: 'M',
  },
  {
    id: 'maono',
    name: 'Maono',
    logo: '/assets/brands/maono.png',
    category: 'Audio / IT',
    specialty: 'Micrófonos de estudio USB/XLR, interfaces y consolas',
    letter: 'M',
  },
  {
    id: 'mimosa',
    name: 'Mimosa',
    logo: '/assets/brands/mimosa.png',
    category: 'Redes',
    specialty: 'Radioenlaces inalámbricos gigabit punto a punto y multipunto',
    letter: 'M',
  },
  {
    id: 'maxell',
    name: 'Maxell',
    logo: '/assets/brands/maxell.png',
    category: 'Audio / IT',
    specialty: 'Pilas, baterías, memorias, auriculares y accesorios diarios',
    letter: 'M',
  },
  {
    id: 'mcdi',
    name: 'MCDI',
    logo: '/assets/brands/mcdi.png',
    category: 'Cámaras',
    specialty: 'Receptores y software para centrales de monitoreo de alarmas',
    letter: 'M',
  },
  {
    id: 'netac',
    name: 'Netac',
    logo: '/assets/brands/netac.png',
    category: 'Audio / IT',
    specialty: 'Discos SSD NVMe/SATA, memorias RAM, microSD y USB',
    letter: 'N',
  },
  {
    id: 'notifier',
    name: 'NOTIFIER by Honeywell',
    logo: '/assets/brands/notifier.png',
    category: 'Cámaras',
    specialty: 'Centrales inteligentes de detección y alarma contra incendios',
    letter: 'N',
  },
  {
    id: 'orientek',
    name: 'ORIENTek',
    logo: '/assets/brands/orientek.png',
    category: 'Redes',
    specialty: 'Fusionadoras de fibra óptica, OTDR e instrumental FTTH',
    letter: 'O',
  },
  {
    id: 'omada',
    name: 'Omada by TP-Link',
    logo: '/assets/brands/omada.png',
    category: 'Redes',
    specialty: 'Redes SDN corporativas con puntos de acceso Wi-Fi en la nube',
    letter: 'O',
  },
  {
    id: 'paradox',
    name: 'Paradox',
    logo: '/assets/brands/paradox.png',
    category: 'Cámaras',
    specialty: 'Paneles de alarma cableados/híbridos, teclados y sensores',
    letter: 'P',
  },
  {
    id: 'qnap',
    name: 'QNAP',
    logo: '/assets/brands/qnap.png',
    category: 'Audio / IT',
    specialty: 'Servidores de almacenamiento en red NAS y respaldo empresarial',
    letter: 'Q',
  },
  {
    id: 'ruijie',
    name: 'Ruijie',
    logo: '/assets/brands/ruijie.png',
    category: 'Redes',
    specialty: 'Redes empresariales Wi-Fi 6/7, switches core y seguridad',
    letter: 'R',
  },
  {
    id: 'rf-elements',
    name: 'RF Elements',
    logo: '/assets/brands/rf-elements.png',
    category: 'Redes',
    specialty: 'Antenas de bocina simétricas sin pérdidas para radioenlaces',
    letter: 'R',
  },
  {
    id: 'reyee',
    name: 'Reyee by Ruijie',
    logo: '/assets/brands/reyee.png',
    category: 'Redes',
    specialty: 'Access points, switches PoE y routers cloud para negocios',
    letter: 'R',
  },
  {
    id: 'seagate',
    name: 'Seagate',
    logo: '/assets/brands/seagate.png',
    category: 'Audio / IT',
    specialty: 'Discos duros SkyHawk 24/7 para CCTV, IronWolf NAS y externos',
    letter: 'S',
  },
  {
    id: 'sentek',
    name: 'Sentek',
    logo: '/assets/brands/sentek.png',
    category: 'Cámaras',
    specialty: 'Detectores convencionales de humo, calor y seguridad',
    letter: 'S',
  },
  {
    id: 'safewell',
    name: 'Safewell',
    logo: '/assets/brands/safewell.png',
    category: 'Electrodomésticos',
    specialty: 'Cajas fuertes electrónicas y biométricas para hogar y oficina',
    letter: 'S',
  },
  {
    id: 'sonoff',
    name: 'SONOFF',
    logo: '/assets/brands/sonoff.png',
    category: 'Electrodomésticos',
    specialty: 'Interruptores Wi-Fi/Zigbee, domótica e iluminación inteligente',
    letter: 'S',
  },
  {
    id: 'scanavini',
    name: 'Scanavini',
    logo: '/assets/brands/scanavini.png',
    category: 'Herramientas',
    specialty: 'Cerraduras mecánicas, cerrojos y quincallería de seguridad',
    letter: 'S',
  },
  {
    id: 'system-sensor',
    name: 'System Sensor',
    logo: '/assets/brands/system-sensor.png',
    category: 'Cámaras',
    specialty: 'Sensores de humo y dispositivos audiovisuales de notificación',
    letter: 'S',
  },
  {
    id: 'tp-link',
    name: 'TP-Link',
    logo: '/assets/brands/tp-link.png',
    category: 'Redes',
    specialty: 'Routers Wi-Fi 6, sistemas Deco Mesh, switches y adaptadores',
    letter: 'T',
  },
  {
    id: 'toshiba',
    name: 'Toshiba',
    logo: '/assets/brands/toshiba.png',
    category: 'Audio / IT',
    specialty: 'Smart TVs 4K QLED/UHD Regza, almacenamiento S300 y tecnología IT',
    letter: 'T',
  },
  {
    id: 'transformers',
    name: 'Transformers',
    logo: '/assets/brands/transformers.png',
    category: 'Audio / IT',
    specialty: 'Audífonos TWS, periféricos y accesorios tecnológicos portátiles',
    letter: 'T',
  },
  {
    id: 'togo-power',
    name: 'Togo POWER',
    logo: '/assets/brands/togo-power.png',
    category: 'Energía Solar',
    specialty: 'Estaciones de energía portátiles y paneles solares plegables',
    letter: 'T',
  },
  {
    id: 'tapo',
    name: 'Tapo',
    logo: '/assets/brands/tapo.png',
    category: 'Cámaras',
    specialty: 'Cámaras Wi-Fi para el hogar, enchufes y focos inteligentes',
    letter: 'T',
  },
  {
    id: 'ugreen',
    name: 'UGREEN',
    logo: '/assets/brands/ugreen.png',
    category: 'Audio / IT',
    specialty: 'Cargadores rápidos GaN, hubs USB-C, cables 4K/8K y NAS',
    letter: 'U',
  },
  {
    id: 'ubiquiti',
    name: 'Ubiquiti',
    logo: '/assets/brands/ubiquiti.png',
    category: 'Redes',
    specialty: 'Ecosistema UniFi Wi-Fi empresarial, switches PoE y airMAX',
    letter: 'U',
  },
  {
    id: 'uni-t',
    name: 'UNI-T',
    logo: '/assets/brands/uni-t.png',
    category: 'Herramientas',
    specialty: 'Multímetros digitales, pinzas amperimétricas y termógrafos',
    letter: 'U',
  },
  {
    id: 'v-sol',
    name: 'V-SOL',
    logo: '/assets/brands/v-sol.png',
    category: 'Redes',
    specialty: 'OLTs, ONTs GPON/EPON y routers inalámbricos para fibra',
    letter: 'V',
  },
  {
    id: 'voniko',
    name: 'Voniko',
    logo: '/assets/brands/voniko.png',
    category: 'Energía Solar',
    specialty: 'Pilas alcalinas y baterías de larga duración',
    letter: 'V',
  },
  {
    id: 'vicom',
    name: 'VICOM',
    logo: '/assets/brands/vicom.png',
    category: 'Motores',
    specialty: 'Cableado UTP, coaxial, alarma e instalaciones eléctricas',
    letter: 'V',
  },
  {
    id: 'wd',
    name: 'WD',
    logo: '/assets/brands/wd.png',
    category: 'Audio / IT',
    specialty: 'Discos WD Purple para CCTV, Red NAS y unidades externas',
    letter: 'W',
  },
  {
    id: 'wi-tek',
    name: 'Wi-Tek',
    logo: '/assets/brands/wi-tek.png',
    category: 'Redes',
    specialty: 'Switches PoE industriales, extensores y radioenlaces CPE',
    letter: 'W',
  },
  {
    id: 'winland',
    name: 'Winland',
    logo: '/assets/brands/winland.png',
    category: 'Cámaras',
    specialty: 'Sensores críticos de temperatura, humedad y filtraciones',
    letter: 'W',
  },
  {
    id: 'yaber',
    name: 'Yaber',
    logo: '/assets/brands/yaber.png',
    category: 'Audio / IT',
    specialty: 'Proyectores LED Full HD y 4K portátiles con Wi-Fi',
    letter: 'Y',
  },
  {
    id: 'yealink',
    name: 'Yealink',
    logo: '/assets/brands/yealink.png',
    category: 'Redes',
    specialty: 'Teléfonos IP corporativos, salas de videoconferencia y diademas',
    letter: 'Y',
  },
  {
    id: 'yeastar',
    name: 'Yeastar',
    logo: '/assets/brands/yeastar.png',
    category: 'Redes',
    specialty: 'Centrales telefónicas IP PBX P-Series y gateways VoIP',
    letter: 'Y',
  },
];

export const FEATURED_BRANDS: BrandInfo[] = ALL_BRANDS.filter((b) => b.featured);

export const BRAND_MAP: Record<BrandId, BrandInfo> = Object.fromEntries(
  ALL_BRANDS.map((b) => [b.id, b])
) as Record<BrandId, BrandInfo>;
