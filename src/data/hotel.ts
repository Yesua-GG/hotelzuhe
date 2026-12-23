export const HOTEL_CONFIG = {
  nombre: "Hotel Zuhe",
  tagline: "Experiencias que Energizan en Paipa, Boyacá",
  ciudad: "Paipa, Boyacá, Colombia",
  direccion: "Calle 25 # 18-32, Paipa, Boyacá",
  telefono: "+57 316 833 1559",
  whatsapp: "573168331559",
  email: "hotel.zuhe@yahoo.com",
  rnt: "RNT #9312",
  numeroHabitaciones: 45,
  checkinTime: "15:00",
  checkoutTime: "13:00",
  cloudbedsBookingUrl: "https://hotels.cloudbeds.com/es/reservation/rSybMk",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotel+Zuhe+Calle+25+18-32+Paipa+Boyaca",
  coordenadas: {
    lat: "5.7806",
    lng: "-73.1172"
  },
  redes: {
    facebook: "https://facebook.com/hotelzuhepaipa",
    instagram: "https://instagram.com/hotelzuhe/",
    youtube: "https://youtube.com/@HotelZuhe"
  }
};

export interface Habitacion {
  slug: string;
  nombre: string;
  subtitulo: string;
  descripcion: string;
  capacidad: string;
  cama: string;
  area: string;
  precioReferencia: string;
  cloudbedsRoomTypeId: string;
  amenidades: string[];
  imagen: string;
}

export const HABITACIONES: Habitacion[] = [
  {
    slug: "habitacion-estandar",
    nombre: "Habitación Estándar",
    subtitulo: "Confort y descanso tranquilo en el centro de Paipa",
    descripcion: "Acogedora habitación con vista a la ciudad, baño privado con agua caliente, TV de pantalla plana con cable, escritorio, caja fuerte, Wi-Fi de alta velocidad, acceso para silla de ruedas y llegada al piso en ascensor.",
    capacidad: "Máx. 2 Personas",
    cama: "1 Cama Doble",
    area: "15 m²",
    precioReferencia: "Desayuno incluido",
    cloudbedsRoomTypeId: "",
    amenidades: ["Desayuno incluido", "Wi-Fi Alta Velocidad", "TV Pantalla Plana", "Acceso en Ascensor", "Caja fuerte", "Escritorio"],
    imagen: "/images/hab-estandar.webp"
  },
  {
    slug: "habitacion-twin",
    nombre: "Habitación Twin",
    subtitulo: "Ideal para compartir con comodidad y accesibilidad",
    descripcion: "Equipada con dos camas individuales, vista a la ciudad, baño privado con ducha y artículos de aseo gratuitos, TV por cable, escritorio, caja fuerte, accesibilidad para silla de ruedas y acceso por ascensor.",
    capacidad: "Máx. 2 Personas",
    cama: "2 Camas Individuales",
    area: "13 m²",
    precioReferencia: "Desayuno incluido",
    cloudbedsRoomTypeId: "",
    amenidades: ["Desayuno incluido", "Wi-Fi Alta Velocidad", "Accesible silla de ruedas", "Acceso en Ascensor", "Caja fuerte"],
    imagen: "/images/hab-twin.webp"
  },
  {
    slug: "habitacion-triple",
    nombre: "Habitación Triple",
    subtitulo: "Práctica y confortable para grupos o viajeros",
    descripcion: "Habitación con tres camas individuales y vista a la ciudad. Incluye baño privado con agua caliente, TV de pantalla plana, escritorio, caja fuerte, Wi-Fi de alta velocidad y acceso por ascensor.",
    capacidad: "Máx. 3 Personas",
    cama: "3 Camas Individuales",
    area: "17 m²",
    precioReferencia: "Desayuno incluido",
    cloudbedsRoomTypeId: "",
    amenidades: ["Desayuno incluido", "Wi-Fi Alta Velocidad", "TV Pantalla Plana", "Acceso en Ascensor", "Caja fuerte"],
    imagen: "/images/hab-triple.webp"
  },
  {
    slug: "habitacion-familiar",
    nombre: "Habitación Familiar",
    subtitulo: "Amplitud y funcionalidad para disfrutar en familia",
    descripcion: "Diseñada para familias que buscan descanso y ubicación central en Paipa. Cuenta con cama doble y camas sencillas, vista a la ciudad, baño privado, TV por cable, escritorio, caja fuerte y acceso en ascensor.",
    capacidad: "Hasta 5 Personas",
    cama: "1 Cama Doble + 2 Sencillas",
    area: "17 m²",
    precioReferencia: "Desayuno incluido",
    cloudbedsRoomTypeId: "",
    amenidades: ["Desayuno incluido", "Wi-Fi Alta Velocidad", "Pet Friendly", "Acceso en Ascensor", "Caja fuerte"],
    imagen: "/images/hab-familiar.webp"
  },
  {
    slug: "habitacion-ejecutiva",
    nombre: "Habitación Ejecutiva",
    subtitulo: "Pensada para viajeros Bleisure y estadías de trabajo",
    descripcion: "Combina productividad y descanso con escritorio funcional, Wi-Fi de alta velocidad, cama doble y cama sencilla, vista a la ciudad, baño privado, caja fuerte y acceso directo en ascensor.",
    capacidad: "Máx. 3 Personas",
    cama: "1 Cama Doble + 1 Sencilla",
    area: "17 m²",
    precioReferencia: "Ideal Bleisure",
    cloudbedsRoomTypeId: "",
    amenidades: ["Desayuno incluido", "Escritorio de trabajo", "Wi-Fi Alta Velocidad", "Acceso a Coworking", "Acceso en Ascensor"],
    imagen: "/images/hab-ejecutiva.webp"
  },
  {
    slug: "suite-zuhe",
    nombre: "Suite Zuhe",
    subtitulo: "Oasis romántico con jacuzzi privado y sala de estar",
    descripcion: "Nuestra categoría insignia de 37 m² con vista cautivadora de la ciudad. Cuenta con cama King Size, elegante sala de estar independiente, lujoso jacuzzi privado, baño con ducha refrescante, TV, escritorio y acceso en ascensor.",
    capacidad: "Máx. 2 Personas",
    cama: "1 Cama King Size",
    area: "37 m²",
    precioReferencia: "Jacuzzi Privado",
    cloudbedsRoomTypeId: "",
    amenidades: ["Jacuzzi Privado", "Sala de Estar", "Desayuno incluido", "Wi-Fi Alta Velocidad", "Acceso en Ascensor"],
    imagen: "/images/hab-suite.webp"
  }
];

export interface FaqItem {
  pregunta: string;
  respuesta: string;
}

export const FAQS_HOTEL: FaqItem[] = [
  {
    pregunta: "¿El Hotel Zuhe en el centro de Paipa cuenta con ascensor?",
    respuesta: "Sí. Hotel Zuhe cuenta con ascensor para acceder cómodamente a sus 45 habitaciones en todos los pisos, además de habitaciones con accesibilidad para silla de ruedas."
  },
  {
    pregunta: "¿El hotel es Pet Friendly (aceptan mascotas)?",
    respuesta: "Sí, somos un hotel Pet Friendly en Paipa. Puedes hospedarte con tu mascota consultando previamente las condiciones de estadía a través de nuestro WhatsApp directo."
  },
  {
    pregunta: "¿La tarifa de alojamiento incluye desayuno y parqueadero?",
    respuesta: "Todas las reservas incluyen desayuno en Restaurante Nemqueteba (cazuela paipana típica o desayuno americano), Wi-Fi de alta velocidad y parqueadero privado gratuito."
  },
  {
    pregunta: "¿A qué distancia está el Hotel Zuhe del Lago Sochagota y los Termales de Paipa?",
    respuesta: "Estamos ubicados en la Calle 25 # 18-32, en pleno corazón de Paipa, a pocos minutos en vehículo o caminata tranquila del Lago Sochagota y las piscinas termales."
  },
  {
    pregunta: "¿Cuál es el horario de check-in, check-out y recepción?",
    respuesta: "Contamos con recepción disponible las 24 horas del día. El horario estándar de check-in es a partir de las 15:00 y el check-out hasta las 13:00."
  },
  {
    pregunta: "¿Cómo funciona la reserva directa sin intermediarios?",
    respuesta: "Nuestro buscador te conecta directamente con el motor oficial Cloudbeds del Hotel Zuhe para confirmar disponibilidad inmediata sin comisiones adicionales de agencias."
  }
];

export interface ExperienciaPaipa {
  titulo: string;
  categoria: string;
  descripcion: string;
  imagen: string;
  alt: string;
}

export const EXPERIENCIAS_PAIPA: ExperienciaPaipa[] = [
  {
    titulo: "Lago Sochagota",
    categoria: "Naturaleza & Náutica",
    descripcion: "A pocos minutos del hotel, ideal para caminatas al amanecer, deportes náuticos, paseos en lancha y gastronomía frente al lago.",
    imagen: "/images/lago-sochagota.webp",
    alt: "Lago Sochagota en Paipa, Boyacá cerca del Hotel Zuhe"
  },
  {
    titulo: "Termales de Paipa",
    categoria: "Bienestar Termomedicinal",
    descripcion: "Sumérgete en las aguas mineromedicinales más reconocidas de Colombia para complementar tu circuito de relajación en Spa Zuhe.",
    imagen: "/images/exp-termales.webp",
    alt: "Aguas termales en Paipa, Boyacá"
  },
  {
    titulo: "Monumento Pantano de Vargas",
    categoria: "Historia & Cultura",
    descripcion: "Recorre uno de los escenarios históricos más emblemáticos de la independencia de Colombia y disfruta los paisajes del valle boyacense.",
    imagen: "/images/exp-pantano.webp",
    alt: "Monumento a los Lanceros del Pantano de Vargas en Paipa"
  },
  {
    titulo: "Pueblito Boyacense",
    categoria: "Arquitectura & Tradición",
    descripcion: "Descubre réplicas de los pueblos más hermosos de Boyacá, arquitectura colonial, artesanías locales y cafés tradicionales.",
    imagen: "/images/exp-pueblito.webp",
    alt: "Pueblito Boyacense cerca de Paipa, Boyacá"
  },
  {
    titulo: "Ruta del Queso Paipa",
    categoria: "Gastronomía de Origen",
    descripcion: "Degusta el auténtico Queso Paipa con denominación de origen en las queseras tradicionales y en nuestro Restaurante Nemqueteba.",
    imagen: "/images/exp-queso-paipa.webp",
    alt: "Queso Paipa artesanal con denominación de origen"
  },
  {
    titulo: "Artesanías y Ruana Boyacense",
    categoria: "Turismo 3C",
    descripcion: "Conecta con las tradiciones textiles de la tierra de sumercé en talleres familiares de tejido artesanal en lana virgen.",
    imagen: "/images/exp-ruana.webp",
    alt: "Tejido tradicional de ruana en Boyacá"
  }
];


export interface BeneficioDirecto {
  icono: 'shield-check' | 'utensils' | 'check-circle' | 'clock';
  titulo: string;
  detalle: string;
}

export const BENEFICIOS_RESERVA_DIRECTA: BeneficioDirecto[] = [
  {
    icono: 'shield-check',
    titulo: 'Mejor tarifa directa',
    detalle: 'Sin comisiones de agencias ni intermediarios.'
  },
  {
    icono: 'utensils',
    titulo: 'Desayuno incluido',
    detalle: 'Cazuela paipana típica o americano en Restaurante Nemqueteba.'
  },
  {
    icono: 'check-circle',
    titulo: 'Parqueadero gratuito',
    detalle: 'Estacionamiento privado y Wi-Fi de alta velocidad.'
  },
  {
    icono: 'clock',
    titulo: 'Atención directa 24/7',
    detalle: 'Confirmación inmediata en Cloudbeds y soporte por WhatsApp.'
  }
];

export interface PlanOferta {
  slug: string;
  titulo: string;
  categoria: string;
  subtitulo: string;
  descripcion: string;
  incluye: string[];
  imagen: string;
  whatsappText: string;
  reservaDirecta: boolean;
}

export const PLANES_OFERTAS: PlanOferta[] = [
  {
    slug: 'plan-romantico-suite-spa',
    titulo: 'Plan Romántico Suite Zuhe & Spa',
    categoria: 'Parejas & Aniversarios',
    subtitulo: 'Escapada privada de descanso y bienestar en Paipa',
    descripcion: 'Disfruta una noche especial en nuestra Suite Zuhe de 37 m² con jacuzzi privado, sala de estar independiente y circuito de relajación en Spa Zuhe.',
    incluye: [
      'Alojamiento en Suite Zuhe con jacuzzi privado',
      'Desayuno incluido en Restaurante Nemqueteba',
      'Acceso a zonas húmedas o sesión de spa (según plan)',
      'Decoración especial bajo solicitud previa'
    ],
    imagen: '/images/hab-suite.webp',
    whatsappText: 'Hola Hotel Zuhe, deseo cotizar el Plan Romántico Suite Zuhe & Spa.',
    reservaDirecta: true
  },
  {
    slug: 'plan-bienestar-biocuantico',
    titulo: 'Plan Bienestar & Terapia Biocuántica',
    categoria: 'Salud & Relax',
    subtitulo: 'Renueva tu energía vital en el 6to piso',
    descripcion: 'Combina descanso hotelero con nuestra Terapia Integrativa Biocuántica, sauna, turco, masaje focalizado con aromaterapia y estética facial.',
    incluye: [
      'Evaluación con Analizador Biocuántico y biodescodificación',
      'Cabina de masaje focalizado con aromaterapia',
      'Acceso a sauna, turco y duchas de hidromasaje',
      'Gimnasio y desayuno saludable incluido'
    ],
    imagen: '/images/spa-zuhe.webp',
    whatsappText: 'Hola Hotel Zuhe, me interesa el Plan Bienestar & Terapia Biocuántica.',
    reservaDirecta: true
  },
  {
    slug: 'plan-corporativo-bleisure',
    titulo: 'Plan Corporativo Bleisure & Coworking',
    categoria: 'Empresas & Nómadas',
    subtitulo: 'Productividad y descanso en el corazón de Paipa',
    descripcion: 'Pensado para viajeros de negocios y equipos de trabajo que buscan Habitación Ejecutiva, escritorio ergonómico, Coworking Zuhe y salones equipados.',
    incluye: [
      'Habitación Ejecutiva o Estándar con escritorio',
      'Acceso a Coworking Zuhe y Wi-Fi de alta velocidad',
      'Menú ejecutivo disponible en Restaurante Nemqueteba',
      'Tarifas preferenciales para grupos y eventos'
    ],
    imagen: '/images/coworking-zuhe.webp',
    whatsappText: 'Hola Hotel Zuhe, deseo información sobre el Plan Corporativo Bleisure y tarifas empresariales.',
    reservaDirecta: true
  },
  {
    slug: 'escapada-familiar-pet-friendly',
    titulo: 'Escapada Familiar Pet Friendly',
    categoria: 'Familias & Mascotas',
    subtitulo: 'Viaja con toda tu familia y tu mascota a Boyacá',
    descripcion: 'Alójate en nuestra Habitación Familiar con ascensor, parqueadero gratuito y ubicación estratégica para recorrer el Lago Sochagota y los Termales de Paipa.',
    incluye: [
      'Habitación Familiar (hasta 5 personas)',
      'Política Pet Friendly (consulta condiciones)',
      'Desayuno típico boyacense incluido',
      'Parqueadero privado gratuito y recepción 24/7'
    ],
    imagen: '/images/hab-familiar.webp',
    whatsappText: 'Hola Hotel Zuhe, quiero cotizar la Escapada Familiar Pet Friendly en Paipa.',
    reservaDirecta: true
  }
];

export type CategoriaGaleria = 'Hotel' | 'Habitaciones' | 'Spa' | 'Restaurante' | 'Eventos' | 'Paipa';

export interface FotoGaleria {
  src: string;
  alt: string;
  titulo: string;
  categoria: CategoriaGaleria;
}

export const GALERIA_FOTOS: FotoGaleria[] = [
  { src: '/images/hero-hotel-zuhe.webp', alt: 'Fachada principal de Hotel Zuhe en el centro de Paipa', titulo: 'Fachada Hotel Zuhe Paipa', categoria: 'Hotel' },
  { src: '/images/hab-suite.webp', alt: 'Suite Zuhe con cama King y decoración especial', titulo: 'Suite Zuhe', categoria: 'Habitaciones' },
  { src: '/images/hab-estandar.webp', alt: 'Habitación Estándar con cama doble y escritorio', titulo: 'Habitación Estándar', categoria: 'Habitaciones' },
  { src: '/images/hab-twin.webp', alt: 'Habitación Twin con dos camas individuales', titulo: 'Habitación Twin', categoria: 'Habitaciones' },
  { src: '/images/hab-familiar.webp', alt: 'Habitación Familiar amplia en Hotel Zuhe', titulo: 'Habitación Familiar', categoria: 'Habitaciones' },
  { src: '/images/hab-ejecutiva.webp', alt: 'Habitación Ejecutiva Bleisure', titulo: 'Habitación Ejecutiva', categoria: 'Habitaciones' },
  { src: '/images/spa-zuhe.webp', alt: 'Spa Zuhe en el sexto piso del hotel', titulo: 'Spa Zuhe 6to Piso', categoria: 'Spa' },
  { src: '/images/spa-masajes.webp', alt: 'Cabina de masajes relajantes en Spa Zuhe', titulo: 'Masajes y Bienestar', categoria: 'Spa' },
  { src: '/images/spa-facial.webp', alt: 'Estética facial profesional en Spa Zuhe', titulo: 'Estética Facial', categoria: 'Spa' },
  { src: '/images/restaurante-nemqueteba.webp', alt: 'Restaurante Nemqueteba en Hotel Zuhe Paipa', titulo: 'Restaurante Nemqueteba', categoria: 'Restaurante' },
  { src: '/images/salon-zaque.webp', alt: 'Salón Zaque para congresos y bodas en Paipa', titulo: 'Salón Zaque (7mo piso)', categoria: 'Eventos' },
  { src: '/images/salon-dorado.webp', alt: 'Salón Dorado para reuniones empresariales', titulo: 'Salón Dorado (2do piso)', categoria: 'Eventos' },
  { src: '/images/coworking-zuhe.webp', alt: 'Espacio de Coworking Zuhe en Paipa', titulo: 'Coworking Zuhe', categoria: 'Eventos' },
  { src: '/images/lago-sochagota.webp', alt: 'Lago Sochagota en Paipa, Boyacá', titulo: 'Lago Sochagota', categoria: 'Paipa' },
  { src: '/images/exp-termales.webp', alt: 'Termales de Paipa cerca del Hotel Zuhe', titulo: 'Termales de Paipa', categoria: 'Paipa' }
];
