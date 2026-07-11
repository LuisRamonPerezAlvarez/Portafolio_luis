import { Project, Skill, ContactInfo } from './types';

export const INITIAL_PROFILE = {
  name: 'Luís Ramón Pérez Álvarez',
  role: 'Estudiante de programación / Desarrollador en formación',
  bio: 'Soy estudiante universitario de ingeniería/tecnología y estoy construyendo mi portafolio para mostrar mis proyectos, habilidades y avances en programación. Apasionado por la resolución de problemas y la creación de soluciones de software eficientes, limpias y escalables.',
  aboutDetailed: 'Actualmente me encuentro enfocado en aprender tecnologías del ecosistema JavaScript y desarrollo full-stack. Mi objetivo es consolidar mis bases teóricas y prácticas para integrarme a equipos de desarrollo profesionales, aportando proactividad, ganas de aprender y compromiso.',
  location: 'San Luis Río Colorado, Sonora, México' // default location
};

export const INITIAL_SKILLS: Skill[] = [
  { name: 'HTML', category: 'frontend', level: 5, iconName: 'Html5' },
  { name: 'CSS', category: 'frontend', level: 4, iconName: 'Css3' },
  { name: 'JavaScript', category: 'frontend', level: 5, iconName: 'Js' },
  { name: 'React', category: 'frontend', level: 4, iconName: 'React' },
  { name: 'Node.js', category: 'backend', level: 3, iconName: 'Node' },
  { name: 'MySQL', category: 'database', level: 4, iconName: 'Database' },
  { name: 'MongoDB', category: 'database', level: 3, iconName: 'Leaf' }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Vital Care',
    description: 'Sistema integral de agenda médica y gestión de citas que optimiza el flujo de atención para clínicas y pacientes.',
    longDescription: 'Vital Care es una plataforma diseñada para resolver los cuellos de botella comunes en clínicas de salud. Permite a los pacientes agendar, reprogramar y cancelar citas médicas de forma automatizada, mientras que los doctores cuentan con un panel dedicado para ver su historial, gestionar horarios y registrar recetas médicas básicas.',
    tags: ['React', 'Node.js', 'MySQL', 'CSS'],
    featured: true,
    category: 'web'
  },
  {
    id: '2',
    title: 'GreenCare',
    description: 'Sistema IoT para el monitoreo y cuidado inteligente de plantas en tiempo real mediante sensores de humedad y luz.',
    longDescription: 'GreenCare conecta sensores físicos de humedad, temperatura y luminosidad a un dashboard web interactivo. El sistema notifica al usuario cuando la planta necesita agua o mayor exposición solar, e incluye un modo de riego automatizado que se activa mediante microcontroladores.',
    tags: ['React', 'JavaScript', 'IoT', 'Node.js'],
    featured: true,
    category: 'web'
  },
  {
    id: '3',
    title: 'Control de Suscripciones',
    description: 'Aplicación financiera para administrar gastos recurrentes, visualizar presupuestos y recibir recordatorios oportunos.',
    longDescription: 'Una herramienta enfocada en las finanzas personales que ayuda a los usuarios a llevar un control estricto de sus servicios de streaming, software y otras suscripciones. Calcula el gasto mensual y anual consolidado, clasifica por categorías y genera alertas de pago programadas.',
    tags: ['React', 'HTML', 'CSS', 'JavaScript'],
    featured: false,
    category: 'web'
  },
  {
    id: '4',
    title: 'Marketplace Inteligente',
    description: 'Proyecto web de comercio electrónico completo con carrito de compras interactivo y gestión centralizada de pedidos.',
    longDescription: 'Marketplace Inteligente es una tienda virtual interactiva que incluye navegación fluida de productos, filtrado dinámico por categorías, sistema de carrito de compras persistente, y un módulo administrativo sencillo para gestionar el estado de los pedidos y el inventario disponible.',
    tags: ['React', 'Node.js', 'MongoDB', 'CSS'],
    featured: false,
    category: 'web'
  },
  {
    id: 'terraria-1',
    title: 'Upgrade Advisor',
    description: 'Mod de Terraria que permite consultar el progreso de las mejoras permanentes del personaje, incluyendo la vida máxima, el maná máximo y las mejoras obtenidas mediante Life Fruits.',
    longDescription: 'Este mod de Terraria permite a los jugadores realizar un seguimiento detallado y consultar en tiempo real el progreso de las mejoras permanentes de sus personajes. Ayuda a saber exactamente cuántos cristales de vida, cristales de maná y frutas de vida se han consumido o faltan para alcanzar los límites máximos permitidos por el juego.',
    tags: ['C#', 'tModLoader', 'Terraria Modding', 'Steam Workshop'],
    steamUrl: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3494489597',
    featured: true,
    category: 'terraria'
  },
  {
    id: 'terraria-2',
    title: 'Slime Carnation',
    description: 'Mod de Terraria que permite que determinados slimes tengan una probabilidad de revivir como Blue Slimes después de ser derrotados. También afecta a King Slime y Queen Slime.',
    longDescription: 'Este mod añade una mecánica de juego impredecible e interactiva en la que ciertos slimes derrotados tienen la posibilidad de reencarnar o revivir como Blue Slimes comunes. Esta lógica de reaparición afecta de forma divertida y desafiante incluso a los jefes King Slime y Queen Slime, extendiendo las batallas de forma orgánica.',
    tags: ['C#', 'tModLoader', 'Terraria Modding', 'Steam Workshop'],
    steamUrl: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3505515240',
    featured: true,
    category: 'terraria'
  },
  {
    id: 'terraria-3',
    title: 'BannerStation',
    description: 'Mod de Terraria desarrollado en C# y tModLoader, relacionado con el uso y administración de banners dentro del juego.',
    longDescription: 'Una solución de calidad de vida que facilita la recolección, almacenamiento, organización y activación de los efectos de los banners de monstruos en Terraria. Permite centralizar la gestión de los banners para que los jugadores puedan disfrutar de los buffs de daño y defensa sin necesidad de saturar visualmente o saturar el espacio físico del mapa.',
    tags: ['C#', 'tModLoader', 'Terraria Modding'],
    featured: false,
    category: 'terraria'
  }
];

export const INITIAL_CONTACT: ContactInfo = {
  email: 'luisramonperezalvarez18@gmail.com',
  github: 'https://github.com/LuisRamonPerezAlvarez',
  location: 'San Luis Río Colorado, Sonora, México'
};
