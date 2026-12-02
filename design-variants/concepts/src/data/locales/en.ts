import type { PageContent } from '../types';

export const en = {
  title: 'Fences and enclosures in Valencia',
  description:
    'Define your boundaries, improve access and prepare your land for your next project.',
  header: {
    companyPlaceholder: '[CONFIRMED COMPANY NAME]',
    skipLink: 'Skip to content',
    navigationLabel: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Language',
    links: {
      opiniones: 'Reviews',
      servicios: 'Services & pricing',
      'zona-de-trabajo': 'Service area',
      'como-trabajamos': 'How it works',
      trabajos: 'Completed projects',
    },
  },
  sections: {
    whatsappDialog: {
      title: 'Continue to WhatsApp?',
      floatingLabel: 'Contact us on WhatsApp',
      description:
        'Use the chat to ask about pricing or discuss your project. The site does not send any messages automatically.',
      cancel: 'Cancel',
      confirm: 'Open WhatsApp',
      contact: 'View contact details',
    },
    reviews: {
      eyebrow: 'Your feedback',
      title: 'Customer reviews',
      demoLabel: 'Demonstration text',
      disclaimer:
        'Fictional examples for the mockup. We will replace them with real customer reviews later.',
      authorHint: 'Fictional customer',
      ratingLabel: 'Example rating: 5 out of 5',
      items: [
        {
          author: 'Maria',
          service: 'fences',
          text: 'We wanted modern fencing that would suit the plot. They helped us choose a solution and discussed the details before starting. The result looks tidy, just as we had imagined.',
        },
        {
          author: 'Alexei',
          service: 'clearing',
          text: 'The plot seems bigger after clearing. There is an easy route through it now, and we can see how to use the space we have recovered. We are very pleased with the change.',
        },
        {
          author: 'Elena',
          service: 'paths',
          text: 'We needed a convenient access route to the house. We discussed the surface and dimensions and agreed the work clearly. Using the entrance is much more pleasant now.',
        },
      ],
    },
    services: {
      title: 'Services & pricing',
      eyebrow: 'Valencia · Work on your plot',
      intro:
        'Explore the options for your plot. Open a service for photos, details and sample prices.',
      close: 'Close service details',
      estimateLabel: 'What to share for an estimate',
      samplePriceLabel: 'Sample price',
      priceNote:
        'Illustrative range. The final quote depends on the scope, materials and site conditions.',
      priceOnRequest: 'Price on request',
      quoteLink: 'Discuss the price of my project',
      priceUnits: { m: 'm', m2: 'm²', tree: 'tree', stump: 'stump' },
      items: {
        fences: {
          title: 'Fences and enclosures',
          estimate:
            'Approximate length, preferred fence type and whether an existing fence needs replacing.',
          description:
            'Define your boundaries with an enclosure suited to the land and how you use it. Discuss a solution for your property or home.',
          imageAlt: 'Contemporary anthracite metal fence on a stone wall.',
        },
        wells: {
          title: 'Concrete well construction',
          estimate: 'The intended use and proposed location.',
          description:
            'We build concrete wells. Tell us the intended use and location so we can assess the structure and scope of construction.',
          imageAlt: 'Concrete well with a closed lid.',
        },
        stone: {
          title: 'Natural stone walls',
          estimate:
            'Approximate wall length and height, and whether the wall will retain soil.',
          description:
            'Manage changes in level and define spaces with natural stone walls. We assess the work according to the purpose of the wall and the plot conditions.',
          imageAlt: 'Natural stone retaining wall beside a terrace.',
        },
        paths: {
          title: 'Paths and access roads',
          estimate:
            'Approximate length and width, planned surface and any vehicle access needs.',
          description:
            'Improve the entrance and routes through your property. We prepare paths and access roads for the intended use and ground conditions.',
          imageAlt: 'Gravel access road between olive trees.',
        },
        drainage: {
          title: 'Drainage installation',
          estimate: 'Where water collects and when the problem occurs.',
          description:
            'Manage water with drainage suited to your plot. The finished installation is covered and the ground surface restored.',
          imageAlt:
            'Completed drainage with a closed trench and a gravel strip.',
        },
        clearing: {
          title: 'Land clearing and preparation',
          estimate:
            'Approximate area, type of vegetation and access to the plot.',
          description:
            'Reclaim usable space on your plot. We remove vegetation that restricts access and prepare the ground for your planned use or work.',
          imageAlt: 'The same plot before and after land clearing.',
        },
        trees: {
          title: 'Tree felling',
          estimate:
            'Number and approximate height of trees, plus any nearby buildings or fences.',
          description:
            'Discuss removing trees that interfere with the use of your plot. We assess the tree, its location and access.',
          imageAlt: 'Tree trunk cut into sections.',
        },
        stumps: {
          title: 'Stump and root removal',
          estimate:
            'Number of stumps, approximate diameters and access for equipment.',
          description:
            'Free the space occupied by a stump for future improvements. Removal is assessed according to size, roots and access.',
          imageAlt: 'Extracted stump and roots.',
        },
      },
      media: {
        before: 'Before',
        after: 'After',
        installation: 'Installation',
        result: 'Result',
        drainageInstallationAlt:
          'Drainage pipe on gravel in a trench lined with geotextile.',
      },
    },
    area: {
      eyebrow: 'Close to your project',
      title: 'Working in Valencia',
      placeholder: '[Confirmed service area]',
      description:
        'Is your plot in Valencia? Tell us the municipality and the work you need so we can clarify coverage and scope.',
      cta: 'Discuss my plot',
      aboutTitle: 'About the company',
    },
    process: {
      eyebrow: 'How it works',
      title: 'From your idea to a clear proposal',
      steps: [
        {
          title: 'Tell us about your project',
          text: 'Share the municipality, the work you need and any approximate measurements or photos you have.',
        },
        {
          title: 'Define the scope together',
          text: 'We review ground conditions, access and materials to clarify what the work includes.',
        },
        {
          title: 'Receive an estimate',
          text: 'Once the scope is clear, we provide an estimate. If a site visit is needed to prepare it, we arrange it with you.',
        },
      ],
      hint: 'Scope and price are agreed before work begins.',
      cta: 'Share your idea with us on WhatsApp',
    },
    gallery: {
      title: 'Completed projects',
      intro: 'Examples of work completed on rural properties and plots.',
      cta: 'Ask about a similar project on WhatsApp',
    },
    faq: {
      eyebrow: 'A clearer picture',
      title: 'Before work begins',
      items: [
        {
          question: 'What affects the price?',
          answer:
            'The type and amount of work, materials, access and ground conditions. Each proposal is therefore specific to the plot.',
        },
        {
          question: 'Is a site visit needed?',
          answer:
            'Photos and measurements help with an initial assessment. If they are insufficient, a visit is arranged before confirming the price.',
        },
        {
          question: 'Can I enquire about just one service?',
          answer:
            'Yes. You can discuss a single task or several related services. We review what you need and which work we can undertake on your plot.',
        },
        {
          question: 'Do you build concrete wells?',
          answer:
            'Yes. To assess construction we need to know the intended use, location and ground conditions.',
        },
        {
          question: 'When can work start?',
          answer:
            'The date depends on scope, materials and availability. It is agreed before work starts.',
        },
      ],
    },
    contact: {
      eyebrow: 'Your next step',
      title: 'Tell us what you want to improve on your plot',
      text: 'Tell us where your plot is in Valencia and what work you need. Add measurements or photos if you have them to help explain your project.',
      numberLabel: 'WhatsApp',
      privacyLink: 'Privacy policy',
    },
    form: {
      title: 'Estimate request',
      municipality: 'Municipality',
      services: 'Type of work',
      description: 'Tell us what you need',
      contact: 'Phone number or email',
      name: 'Name (optional)',
      other: 'Other',
      servicesHint:
        'You can select several jobs. If yours is not listed, choose “Other” and describe what you need.',
      submit: 'Send request',
      sending: 'Sending your request…',
      success: 'We have received your estimate request.',
      error:
        'We could not confirm receipt of your request. Your entries are still on this page; please try again.',
      noticePlaceholder: '[Approved short privacy notice]',
      errors: {
        municipality: 'Enter the municipality.',
        services: 'Select at least one type of work.',
        description: 'Briefly describe what you need.',
        contact: 'Enter a valid phone number or email address.',
      },
      dirtyTitle: 'Switch language?',
      dirtyText:
        'Switching languages will discard unsent form data. Do you want to continue?',
      stay: 'Stay here',
      leave: 'Switch language',
    },
    footer: {
      contact: 'Contact',
      privacy: 'Privacy policy',
    },
    privacy: {
      title: 'Privacy policy',
      back: 'Back to home',
      paragraphs: [],
    },
  },
  hero: {
    eyebrow: 'Valencia · work on your land',
    title: 'Fences and enclosures in Valencia',
    description:
      'Define your boundaries, improve access and prepare your land for your next project.',
    cta: 'Discuss an estimate on WhatsApp',
    externalLinkHint: 'Opens WhatsApp. No message is sent automatically.',
    imagePlaceholder:
      'Photo placeholder. Replace with an approved photograph of a fence installed by the company.',
    imageAlt: 'Contemporary anthracite metal fence on a stone wall.',
  },
} satisfies PageContent;
