import type { PageContent } from '../types';

export const es = {
  title: 'Vallas y cerramientos en Valencia',
  description:
    'Delimita tu parcela, mejora el acceso y prepara el terreno para tu próximo proyecto.',
  header: {
    companyPlaceholder: '[NOMBRE COMERCIAL]',
    skipLink: 'Saltar al contenido',
    navigationLabel: 'Navegación principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    languageLabel: 'Idioma',
    links: {
      opiniones: 'Opiniones',
      servicios: 'Servicios y precios',
      'zona-de-trabajo': 'Zona de trabajo',
      'como-trabajamos': 'Cómo trabajamos',
      trabajos: 'Trabajos realizados',
    },
  },
  sections: {
    whatsappDialog: {
      title: '¿Continuar a WhatsApp?',
      floatingLabel: 'Hablar por WhatsApp',
      description:
        'El chat te permite consultar el precio o hablar de tu proyecto. El sitio no envía ningún mensaje automáticamente.',
      cancel: 'Cancelar',
      confirm: 'Abrir WhatsApp',
      contact: 'Ver contacto',
    },
    reviews: {
      eyebrow: 'Tu opinión cuenta',
      title: 'Opiniones de clientes',
      demoLabel: 'Textos de demostración',
      disclaimer:
        'Ejemplos ficticios para la maqueta. Más adelante los sustituiremos por opiniones reales de clientes.',
      authorHint: 'Cliente ficticio',
      ratingLabel: 'Ejemplo de valoración: 5 de 5',
      items: [
        {
          author: 'María',
          service: 'fences',
          text: 'Queríamos un cerramiento moderno que encajara con la parcela. Nos ayudaron a definir la solución y hablamos de los detalles antes de empezar. El resultado ha quedado cuidado, tal como lo imaginábamos.',
        },
        {
          author: 'Alexéi',
          service: 'clearing',
          text: 'Después del desbroce, la parcela parece más grande. Ahora se puede pasar con facilidad y vemos cómo aprovechar el espacio recuperado. Estamos muy contentos con el cambio.',
        },
        {
          author: 'Elena',
          service: 'paths',
          text: 'Necesitábamos un acceso cómodo a la casa. Hablamos del firme y las medidas y acordamos los trabajos con claridad. Ahora usar la entrada resulta mucho más agradable.',
        },
      ],
    },
    services: {
      title: 'Servicios y precios',
      eyebrow: 'Valencia · Trabajos en tu parcela',
      intro:
        'Explora las opciones para tu parcela. Abre un servicio para ver fotos, detalles y ejemplos de precios.',
      close: 'Cerrar los detalles del servicio',
      estimateLabel: 'Qué indicar para una valoración',
      samplePriceLabel: 'Ejemplo de precio',
      priceNote:
        'Rango ilustrativo. El presupuesto final depende del alcance, los materiales y las condiciones del terreno.',
      priceOnRequest: 'Precio a consultar',
      quoteLink: 'Consultar el precio de mi trabajo',
      priceUnits: { m: 'm', m2: 'm²', tree: 'árbol', stump: 'tocón' },
      items: {
        fences: {
          title: 'Vallas y cerramientos',
          estimate:
            'Longitud aproximada, tipo de valla y si hay que sustituir un cerramiento existente.',
          description:
            'Define los límites de tu parcela con un cerramiento adaptado al terreno y al uso que necesitas. Consúltanos sobre la solución para tu finca o vivienda.',
          imageAlt:
            'Cerramiento de lamas metálicas antracita sobre un muro de piedra.',
        },
        wells: {
          title: 'Construcción de pozos de hormigón',
          estimate: 'Uso previsto y ubicación propuesta.',
          description:
            'Construimos pozos de hormigón. Cuéntanos para qué lo necesitas y dónde se ubicará para valorar sus características y el alcance de la construcción.',
          imageAlt: 'Pozo de hormigón con tapa cerrada en una parcela.',
        },
        stone: {
          title: 'Muros de piedra natural',
          estimate:
            'Longitud y altura aproximadas del muro y si debe contener tierras.',
          description:
            'Organiza los desniveles y delimita espacios con muros de piedra natural. Estudiamos el trabajo según la función del muro y las condiciones de la parcela.',
          imageAlt: 'Muro de piedra natural junto a una terraza.',
        },
        paths: {
          title: 'Caminos y accesos',
          estimate:
            'Longitud y anchura aproximadas, acabado previsto y necesidades de acceso de vehículos.',
          description:
            'Mejora la entrada y los recorridos de tu finca. Acondicionamos caminos y accesos según el uso previsto y el estado del terreno.',
          imageAlt: 'Camino de acceso acondicionado entre olivos.',
        },
        drainage: {
          title: 'Instalación de drenajes',
          estimate: 'Dónde se acumula el agua y cuándo aparece el problema.',
          description:
            'Canaliza el agua del terreno con una solución de drenaje adaptada a la parcela. El resultado es una instalación cubierta y una superficie restituida tras el trabajo.',
          imageAlt:
            'Drenaje terminado con la zanja cubierta y una franja de grava.',
        },
        clearing: {
          title: 'Desbroce y preparación de terrenos',
          estimate:
            'Superficie aproximada, tipo de vegetación y acceso a la parcela.',
          description:
            'Recupera espacio útil en tu parcela. Retiramos la vegetación que dificulta el acceso y preparamos el terreno para el uso o los trabajos previstos.',
          imageAlt:
            'Comparación de una misma parcela antes y después del desbroce.',
        },
        trees: {
          title: 'Tala de árboles',
          estimate:
            'Número y altura aproximada de los árboles, y si hay edificios o vallas cerca.',
          description:
            'Consulta la retirada de árboles que interfieren con el uso de tu parcela. Valoramos el trabajo según el árbol, su ubicación y el acceso.',
          imageAlt: 'Tronco de árbol cortado en secciones.',
        },
        stumps: {
          title: 'Retirada de tocones y raíces',
          estimate:
            'Número de tocones, diámetros aproximados y acceso para la maquinaria.',
          description:
            'Libera la zona ocupada por un tocón para poder acondicionarla. La retirada se valora según el tamaño, las raíces y el acceso al terreno.',
          imageAlt: 'Tocón extraído con sus raíces.',
        },
      },
      media: {
        before: 'Antes',
        after: 'Después',
        installation: 'Instalación',
        result: 'Resultado',
        drainageInstallationAlt:
          'Tubo de drenaje sobre grava en una zanja revestida de geotextil.',
      },
    },
    area: {
      eyebrow: 'Cerca de tu proyecto',
      title: 'Trabajos en Valencia',
      placeholder: '[Zona de trabajo confirmada]',
      description:
        '¿Tu parcela está en Valencia? Cuéntanos el municipio y qué necesitas hacer para concretar la cobertura y el alcance del trabajo.',
      cta: 'Consultar mi parcela',
      aboutTitle: 'Sobre la empresa',
    },
    process: {
      eyebrow: 'Cómo trabajamos',
      title: 'De tu idea a una propuesta concreta',
      steps: [
        {
          title: 'Cuéntanos tu proyecto',
          text: 'Indica el municipio, qué necesitas hacer y, si las tienes, medidas aproximadas o fotografías.',
        },
        {
          title: 'Definimos el trabajo contigo',
          text: 'Aclaramos el estado del terreno, los accesos y los materiales necesarios para definir qué incluye la actuación.',
        },
        {
          title: 'Recibe una valoración',
          text: 'Con el alcance definido, te presentamos la valoración del trabajo. Si hace falta una visita para concretarla, la acordamos contigo.',
        },
      ],
      hint: 'El alcance y el presupuesto se acuerdan antes de empezar el trabajo.',
      cta: 'Comparte tu idea con nosotros por WhatsApp',
    },
    gallery: {
      title: 'Trabajos realizados',
      intro: 'Algunos ejemplos de trabajos realizados en fincas y parcelas.',
      cta: 'Consultar un trabajo similar por WhatsApp',
    },
    faq: {
      eyebrow: 'Todo más claro',
      title: 'Antes de empezar',
      items: [
        {
          question: '¿De qué depende el presupuesto?',
          answer:
            'Del tipo y la cantidad de trabajo, los materiales, el acceso y el estado del terreno. Por eso la propuesta se concreta para cada parcela.',
        },
        {
          question: '¿Hace falta visitar la parcela?',
          answer:
            'Las fotografías y las medidas ayudan a orientar la valoración. Si no bastan para definir el trabajo, se acuerda una visita antes de concretar el presupuesto.',
        },
        {
          question: '¿Puedo consultar un solo servicio?',
          answer:
            'Sí. Puedes consultar una actuación concreta o varias relacionadas. Revisamos qué necesitas y qué trabajos podemos asumir en tu parcela.',
        },
        {
          question: '¿Construís pozos de hormigón?',
          answer:
            'Sí. Para valorar su construcción necesitamos conocer el uso previsto, la ubicación y las características del terreno.',
        },
        {
          question: '¿Cuándo se puede empezar?',
          answer:
            'La fecha depende del alcance, los materiales y la disponibilidad. Se acuerda antes de iniciar los trabajos.',
        },
      ],
    },
    contact: {
      eyebrow: 'Tu siguiente paso',
      title: 'Cuéntanos qué quieres mejorar en tu parcela',
      text: 'Indica dónde está tu parcela en Valencia y qué trabajo necesitas. Si tienes medidas o fotografías, puedes añadirlas para explicar mejor tu proyecto.',
      numberLabel: 'WhatsApp',
      privacyLink: 'Política de privacidad',
    },
    form: {
      title: 'Solicitud de valoración',
      municipality: 'Municipio',
      services: 'Tipo de trabajo',
      description: 'Cuéntanos qué necesitas',
      contact: 'Teléfono o correo electrónico',
      name: 'Nombre (opcional)',
      other: 'Otro',
      servicesHint:
        'Puedes indicar varios trabajos. Si no encuentras el tuyo, elige «Otro» y descríbelo.',
      submit: 'Enviar solicitud',
      sending: 'Enviando solicitud…',
      success: 'Hemos recibido tu solicitud de valoración.',
      error:
        'No hemos podido confirmar la recepción de tu solicitud. Tus datos siguen aquí; puedes volver a intentarlo.',
      noticePlaceholder: '[Aviso breve de tratamiento aprobado]',
      errors: {
        municipality: 'Indica el municipio.',
        services: 'Selecciona al menos un tipo de trabajo.',
        description: 'Describe brevemente qué necesitas.',
        contact: 'Introduce un teléfono o un correo electrónico válido.',
      },
      dirtyTitle: '¿Cambiar de idioma?',
      dirtyText:
        'Al cambiar de idioma se perderán los datos no enviados. ¿Quieres continuar?',
      stay: 'Seguir aquí',
      leave: 'Cambiar idioma',
    },
    footer: {
      contact: 'Contacto',
      privacy: 'Política de privacidad',
    },
    privacy: {
      title: 'Política de privacidad',
      back: 'Volver al inicio',
      paragraphs: [],
    },
  },
  hero: {
    eyebrow: 'Valencia · trabajos en tu parcela',
    title: 'Vallas y cerramientos en Valencia',
    description:
      'Delimita tu parcela, mejora el acceso y prepara el terreno para tu próximo proyecto.',
    cta: 'Pedir una valoración por WhatsApp',
    externalLinkHint: 'Abre WhatsApp. El mensaje no se envía automáticamente.',
    imagePlaceholder:
      'Espacio para fotografía. Sustituir por una foto aprobada de un cerramiento de la empresa.',
    imageAlt:
      'Cerramiento de lamas metálicas antracita sobre un muro de piedra.',
  },
} satisfies PageContent;
