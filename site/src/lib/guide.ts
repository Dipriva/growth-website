/**
 * The guide (/ai/ and /es/ia/): a business drawn as a floor plan, with a room for each team. Each
 * team shows one job for AI, what the owner already has for it, what gets set up together and what
 * the owner decides. Owners think in teams, so that is the word on the page: "team" in English and
 * "área" in Spanish, because "equipo" also means equipment. In the code a team is still a room.
 *
 * The rule behind the page: the business is the star, not the AI. So it never lists what AI can do
 * for its own sake, and every example ends with the one thing that needs a person.
 *
 * What stays off it: prices, promised results, client names, tax or legal advice, and any job where
 * AI moves money or decides who gets hired, paid or let go. Every example says it is a sample.
 * Accounting stops at a draft: tools do the math, and the accountant has the last word.
 *
 * The free check, the five answers and the three ways to get help are named here in the words of
 * offer.ts. If those change, this page changes with them.
 *
 * When one language changes, the other changes in the same commit.
 */
import type { Lang } from './copy';

/** Where each room sits on the plan: left, top, width and height, on a sheet of 340 by 436. Same order as `rooms`. */
export const PLAN = { width: 340, height: 436 } as const;
export const ROOM_BOXES = [
  [6, 6, 164, 92],
  [170, 6, 164, 92],
  [6, 98, 200, 92],
  [206, 98, 128, 92],
  [6, 190, 200, 92],
  [206, 190, 128, 92],
  [6, 282, 164, 92],
  [170, 282, 164, 92],
] as const;

/** The team that is open when the page loads: Finance. It shows at once that AI is more than a chat window. */
export const OPEN_ROOM = 5;

type Room = {
  /** The team's own address, after the #. A link to one team can be sent to an owner, so it never changes. */
  id: string;
  /** The address it had on the first day, when the page went room by room. It still opens the team. */
  was?: string;
  name: string;
  title: string;
  body: string;
  /** You already have, we set up together, you get, you decide. */
  rows: readonly [string, string, string, string];
  sample: { title: string; done: readonly string[]; needs: string };
  /** One more line where the limits have to be plain. */
  note?: string;
  /** The jobs an owner can tick. The first one is the example above it. */
  jobs: readonly string[];
};

type Guide = {
  meta: { title: string; description: string };
  crumb: string;
  line: string;
  h1: readonly [string, string];
  sub: string;
  plan: {
    id: string;
    h2: string;
    body: string;
    /** The name of the row of teams, for screen readers. */
    label: string;
    door: string;
    base: { name: string; body: string };
    note: string;
  };
  labels: {
    rows: readonly [string, string, string, string];
    sample: string;
    needs: string;
    pick: string;
    you: string;
    next: string;
    back: string;
    /** {n} is the number of jobs ticked. */
    one: string;
    many: string;
    see: string;
  };
  rooms: readonly Room[];
  base: {
    id: string;
    h2: string;
    body: string;
    questions: readonly { q: string; a: string }[];
    coverage: string;
    card: {
      h3: string;
      body: string;
      title: string;
      rows: readonly { tool: string; verdict: string; cut?: boolean }[];
      added: { label: string; value: string };
    };
    pick: string;
    jobs: readonly string[];
  };
  list: {
    id: string;
    h2: string;
    body: string;
    title: string;
    pick: string;
    first: string;
    empty: string;
    open: string;
    copy: string;
    copied: string;
    failed: string;
    note: string;
    /** The three headings of the text the button copies. */
    text: { title: string; first: string; then: string };
  };
  help: {
    h2: string;
    items: readonly { title: string; body: string; link: string; to: 'toolsCheck' | 'solutions' | 'workshop' }[];
    promise: string;
    limits: string;
  };
  closing: { h2: string; body: string };
};

export const guide: Record<Lang, Guide> = {
  en: {
    meta: {
      title: 'You Have AI. Does It Have a Job? | Dipriva',
      description:
        'Walk through your business team by team, from sales to your accountant’s folder. See one job for AI in each, what you already have, and what you decide.',
    },
    crumb: 'AI, team by team',
    line: 'A guide for business owners, in plain language',
    h1: ['You have AI. ', 'Does\u00a0it\u00a0have a\u00a0job?'],
    sub: 'Give it one. Here is your business as a floor plan, team by team. Each one shows a job for AI, what you already have for it, and what stays in your hands.',
    plan: {
      id: 'plan',
      h2: 'Your business, team by team.',
      body: 'Open a team, even if that team is just you. Every job starts with the tools you already pay for. Tick the ones you’d want done and your list fills in below.',
      label: 'Teams in your business',
      door: 'Customers come in here',
      base: { name: 'IT', body: 'logins, plans, files and safety' },
      note: 'These are examples, with made-up details. What your tools can do depends on which ones you have and the plan you pay for.',
    },
    labels: {
      rows: ['You already have', 'We set up together', 'You get', 'You decide'],
      sample: 'Sample',
      needs: 'Needs you',
      pick: 'Tick the jobs you’d want done here.',
      you: 'You',
      next: 'Next team',
      back: 'Back to the plan',
      one: '1 job on your list.',
      many: '{n} jobs on your list.',
      see: 'See your list',
    },
    rooms: [
      {
        id: 'marketing',
        was: 'found',
        name: 'Marketing',
        title: 'The same facts everywhere.',
        body: 'AI reads your website, your Google listing and your social pages side by side and marks what doesn’t match. You say which one is right.',
        rows: [
          'A website, a Google listing and a Facebook page',
          'One page with the right hours, services and area',
          'A list of what doesn’t match, with new wording ready',
          'What goes public',
        ],
        sample: {
          title: 'What customers see, checked',
          done: ['Phone number: the same in all three.', 'Services: two are missing on Google. Wording ready.', 'Spanish page: matches the English one.'],
          needs: 'Your website says Saturdays until 2:00\u00a0p.m. Google says noon. Which one is right?',
        },
        jobs: [
          'Make every listing say the same thing',
          'Turn job photos into posts',
          'Draft a reply to every review',
          'Turn customer questions into posts',
          'Make one flyer in two languages',
        ],
      },
      {
        id: 'sales',
        name: 'Sales',
        title: 'The first answer to a price request.',
        body: 'Someone asks for a price. AI drafts the reply the way you’d write it, with the questions you always ask. You read it and send it.',
        rows: [
          'A website form and your email',
          'Three good replies you already sent, as the model',
          'A draft waiting for you, in the customer’s language',
          'The price, and when the reply goes out',
        ],
        sample: {
          title: 'Reply to Laura, ready to read',
          done: ['Repeats what she asked for, so she knows you read it.', 'Asks the two questions you always ask.', 'Offers the two open times on your calendar.'],
          needs: 'She wants a price today. Do you give one before you see the job?',
        },
        jobs: [
          'Draft the first answer to a price request',
          'Follow up on open quotes',
          'Turn a site visit into a quote',
          'Write to customers who went quiet',
          'Get one page on a customer before you call',
          'See why you lose quotes',
          'Turn meeting notes into next steps',
        ],
      },
      {
        id: 'orders',
        name: 'Orders and inventory',
        title: 'One ticket for every order.',
        body: 'Orders come by text, by phone and on paper. AI turns each one into the same ticket and marks what’s missing before anyone starts.',
        rows: ['Texts, calls and a notebook', 'One order form, the same for everyone', 'A filled-in ticket for each order', 'What you confirm with the customer'],
        sample: {
          title: 'Order ticket, from a text message',
          done: ['Item: 40 large boxes, same as last time.', 'Needed by: Friday.', 'Customer: David, already on your list.'],
          needs: 'The message doesn’t say pickup or delivery. Ask him before you load.',
        },
        jobs: ['Turn every order into one ticket', 'Keep the reorder list up to date', 'Track parts and packages in one place', 'Compare supplier prices'],
      },
      {
        id: 'operations',
        was: 'jobs',
        name: 'Operations',
        title: 'A report from your own voice.',
        body: 'Record one minute on your phone before you drive off. AI writes the report for your file and a short note for the customer.',
        rows: ['A phone that records', 'A report laid out the way you like it', 'The report and a customer note, in English or Spanish', 'What the customer sees'],
        sample: {
          title: 'Water heater, finished today',
          done: ['What you did, in the order you said it.', 'Parts used, as a list.', 'A customer note, in Spanish.'],
          needs: 'You said the shutoff valve is old. Does that go in the customer’s note?',
        },
        jobs: ['Write the job report from your voice', 'Plan the week’s schedule', 'Sum up a long bid document', 'Keep track of truck and equipment service'],
      },
      {
        id: 'customer-service',
        was: 'customers',
        name: 'Customer service',
        title: 'Monday’s inbox, already sorted.',
        body: 'AI sorts the weekend’s email into three piles by your rules and drafts the easy replies. The hard ones go on top, for you.',
        rows: [
          'Email, with the AI part still switched off',
          'Three piles, sorted by your rules',
          'Drafts for the easy ones, the hard ones on top',
          'What gets sent, and how to answer the hard ones',
        ],
        sample: {
          title: 'Monday, 8:00\u00a0a.m.',
          done: ['Answer today: four messages, drafts ready.', 'Can wait: nine.', 'Nothing to do: 22.'],
          needs: 'One customer is unhappy with a bill. Call before you write.',
        },
        jobs: ['Sort the Monday inbox', 'Turn voicemails into a call-back list', 'Keep a list of renewals coming up', 'Ask customers for missing paperwork'],
      },
      {
        id: 'finance',
        was: 'money',
        name: 'Finance',
        title: 'Ready for your accountant.',
        body: 'Your invoicing and bank tools do the math. AI puts the reports your accountant asks for in one place, marks what’s missing and writes the cover page.',
        rows: [
          'Invoicing, a bank app and a card reader',
          'One folder and one checklist a month',
          'The reports they ask for, and a draft profit and loss',
          'What you send, and when',
        ],
        sample: {
          title: 'November, for your accountant',
          done: [
            'Bank and card statements: in the folder.',
            'Income and expenses: sorted by type.',
            'Profit and loss: marked “Draft, for your accountant.”',
          ],
          needs: 'Two card payments have no receipt. What were they for?',
        },
        note: 'This gets your records in order. Your accountant decides what’s right and gives the tax advice.',
        jobs: [
          'Get the month ready for your accountant',
          'Follow up on late invoices',
          'See which jobs made money',
          'Sort receipts by type',
          'See the next 30 days of cash',
        ],
      },
      {
        id: 'hr',
        was: 'people',
        name: 'HR',
        title: 'Training that stays written.',
        body: 'Explain a task once, out loud. AI writes the steps in English and Spanish. You correct them, and the next new hire reads the same page.',
        rows: ['What you know by heart', 'One page per task, all in one folder', 'The steps, in English and Spanish', 'When the steps are right, and who learns them'],
        sample: {
          title: 'How we close the shop',
          done: ['Eight steps, in the order you said them.', 'English and Spanish, side by side.', 'A line to sign when someone has learned it.'],
          needs: 'You skipped the cash drawer. Who counts it, and when?',
        },
        note: 'AI never decides who gets hired, paid or let go. A person does.',
        jobs: [
          'Write down how a task is done',
          'Spot hours that look wrong before payroll',
          'Catch licenses before they expire',
          'Write a job ad in two languages',
          'Answer questions from your own handbook',
          'Plan a new hire’s first week',
        ],
      },
      {
        id: 'management',
        was: 'desk',
        name: 'Management',
        title: 'Your week on one page.',
        body: 'Four tools send you four reports. AI puts the few numbers you watch on one page and says where each one came from.',
        rows: ['Four tools with four reports', 'The few numbers you want to see every week', 'One page every Monday, with the source of each number', 'What to do about it'],
        sample: {
          title: 'The week, on one page',
          done: ['Money in, and money still owed to you.', 'Jobs finished, and jobs booked.', 'Quotes sent, and how old each one is.'],
          needs: 'Three quotes are more than two weeks old. Who calls them?',
        },
        jobs: [
          'Put the week on one page',
          'Plan your Monday',
          'Get a second opinion on a decision',
          'Get one page ready before a big meeting',
          'Find anything in your own files',
        ],
      },
    ],
    base: {
      id: 'foundation',
      h2: 'Six questions hold up every team.',
      body: 'We go through them with you before AI gets a job. If one has no answer yet, that’s where we start.',
      questions: [
        { q: 'What job does it do every week?', a: 'One job, with a name. “Helping out” isn’t one.' },
        { q: 'Does it know your business?', a: 'Your services, your hours and how you talk to customers.' },
        { q: 'Is it safe?', a: 'Everyone signs in with their own account, and you’ve decided what AI never sees.' },
        { q: 'Is it the right plan?', a: 'It covers the people who use it, and you don’t pay twice for the same thing.' },
        { q: 'Is the work kept where the company owns it?', a: 'In a company account, not in one person’s.' },
        { q: 'Can your team run it without you?', a: 'Someone else knows how to use it, fix it and turn it off.' },
      ],
      coverage: 'This is not a security, legal or compliance review.',
      card: {
        h3: 'We look first for what you pay for twice.',
        body: 'We don’t sell software, and no software company pays us. You get it in writing: what to keep, what to turn on and what you can cancel.',
        title: 'What’s on your card',
        rows: [
          { tool: 'Email and files', verdict: 'Keep. Turn on the AI part.' },
          { tool: 'Invoicing', verdict: 'Keep. Turn on the reminders.' },
          { tool: 'Booking page', verdict: 'Keep. Add Spanish.' },
          { tool: 'AI writing app', verdict: 'Cancel. Your email already does this.', cut: true },
        ],
        added: { label: 'New tools added', value: 'None' },
      },
      pick: 'Jobs for IT, the base under every team. Tick these too.',
      jobs: ['Find the tools you pay for twice', 'Write down who can sign in to each account', 'Decide where the work is saved', 'Write down what AI never sees'],
    },
    list: {
      id: 'list',
      h2: 'Your list. Pick one to start with.',
      body: 'One job is enough to begin. The rest can wait here.',
      title: 'My list',
      pick: 'Which one goes first?',
      first: 'Start here',
      empty: 'Nothing on it yet. Open a team and tick a job.',
      open: 'Open the plan',
      copy: 'Copy my list',
      copied: 'Copied. Paste it into a note or a message to yourself.',
      failed: 'Your browser didn’t let us copy it. Take a screenshot instead.',
      note: 'Nothing you tick is saved or sent. Copy your list before you close the page.',
      text: { title: 'My list, from dipriva.com/ai', first: 'Start here', then: 'Then' },
    },
    help: {
      h2: 'When you want help, you choose how much.',
      items: [
        {
          title: 'Start with a free Tools Check.',
          body: 'Open one tool you already pay for and share your screen. We look at it with you for 30 minutes and put the answer in writing.',
          link: 'How the check goes',
          to: 'toolsCheck',
        },
        {
          title: 'Then set up the first job.',
          body: 'You do it with a written plan, we do it together in person, or we do it for you.',
          link: 'See all three solutions',
          to: 'solutions',
        },
        {
          title: 'Or learn next to other owners.',
          body: 'In the Owner Workshop you go through your own tools and leave with a written list of what to turn on first.',
          link: 'What we do in the room',
          to: 'workshop',
        },
      ],
      promise: 'We tell you in writing if you don’t need us.',
      limits:
        'Some things we leave to others: legal and tax advice, credit questions and security reviews. We help you get your records ready, and your lawyer and your accountant take it from there.',
    },
    closing: { h2: 'Pick one job. We’ll look at the tool together.', body: 'Bring the job you’d hand over first. 30 minutes, online, and the answer in writing.' },
  },

  es: {
    meta: {
      title: 'Ya tienes IA. ¿Qué trabajo hace? | Dipriva',
      description:
        'Recorre tu negocio área por área, de las ventas a la carpeta de tu contador. Mira un trabajo para la IA en cada una, lo que ya tienes y lo que decides tú.',
    },
    crumb: 'IA, área por área',
    line: 'Una guía para dueños de negocio, en lenguaje sencillo',
    h1: ['Ya tienes IA. ', '¿Qué\u00a0trabajo hace?'],
    sub: 'Dale uno. Este es tu negocio, dibujado como un plano. Cada área muestra un trabajo para la IA, lo que ya tienes para hacerlo y lo que queda en tus manos.',
    plan: {
      id: 'plano',
      h2: 'Tu negocio, área por área.',
      body: 'Abre un área, aunque esa área seas solo tú. Todo empieza con las herramientas digitales que ya pagas. Marca los trabajos que quieras resolver y tu lista se arma abajo.',
      label: 'Áreas de tu negocio',
      door: 'Por aquí entran tus clientes',
      base: { name: 'Tecnología', body: 'accesos, planes, archivos y cuidados' },
      note: 'Son ejemplos, con datos inventados. Lo que pueden hacer tus herramientas depende de cuáles tienes y del plan que pagas.',
    },
    labels: {
      rows: ['Ya tienes', 'Configuramos juntos', 'Recibes', 'Tú decides'],
      sample: 'Ejemplo',
      needs: 'Te toca a ti',
      pick: 'Marca los trabajos que quieras resolver aquí.',
      you: 'Tú',
      next: 'Siguiente área',
      back: 'Volver al plano',
      one: '1 trabajo en tu lista.',
      many: '{n} trabajos en tu lista.',
      see: 'Mira tu lista',
    },
    rooms: [
      {
        id: 'marketing',
        was: 'encontrarte',
        name: 'Marketing',
        title: 'Los mismos datos en todas partes.',
        body: 'La IA compara tu página web, tu perfil de Google y tus redes, y marca lo que no coincide. Tú dices cuál es el dato correcto.',
        rows: [
          'Una página web, un perfil de Google y una página de Facebook',
          'Una hoja con tus horarios, tus servicios y tu zona, ya corregidos',
          'Una lista de lo que no coincide, con el texto nuevo listo',
          'Lo que se publica',
        ],
        sample: {
          title: 'Lo que ven tus clientes, revisado',
          done: ['Teléfono: igual en los tres lugares.', 'Servicios: faltan dos en Google. El texto está listo.', 'Página en inglés: coincide con la de español.'],
          needs: 'Tu página web dice sábados hasta las 2:00\u00a0p.\u00a0m. Google dice mediodía. ¿Cuál es el correcto?',
        },
        jobs: [
          'Hacer que todos tus perfiles digan lo mismo',
          'Convertir fotos de tus trabajos en publicaciones',
          'Redactar una respuesta para cada reseña',
          'Convertir preguntas de clientes en publicaciones',
          'Hacer un volante en dos idiomas',
        ],
      },
      {
        id: 'ventas',
        name: 'Ventas',
        title: 'La primera respuesta cuando piden un precio.',
        body: 'Alguien pide un precio. La IA redacta la respuesta como la escribirías tú, con las preguntas que siempre haces. Tú la lees y la envías.',
        rows: [
          'Un formulario en tu página y tu correo',
          'Tres buenas respuestas tuyas, como modelo',
          'Un borrador que te espera, en el idioma del cliente',
          'El precio, y cuándo sale la respuesta',
        ],
        sample: {
          title: 'Respuesta para Laura, lista para leer',
          done: ['Repite lo que pidió, para que sepa que la leíste.', 'Hace las dos preguntas que siempre haces.', 'Ofrece los dos horarios libres de tu calendario.'],
          needs: 'Quiere un precio hoy mismo. ¿Se lo das antes de ver el trabajo?',
        },
        jobs: [
          'Redactar la primera respuesta cuando piden un precio',
          'Dar seguimiento a las cotizaciones abiertas',
          'Convertir una visita en una cotización',
          'Escribir a los clientes que dejaron de responder',
          'Tener una página sobre el cliente antes de llamar',
          'Ver por qué pierdes cotizaciones',
          'Convertir las notas de una reunión en próximos pasos',
        ],
      },
      {
        id: 'pedidos',
        name: 'Pedidos e inventario',
        title: 'La misma hoja para cada pedido.',
        body: 'Los pedidos llegan por mensaje, por teléfono y en papel. La IA pasa cada uno a la misma hoja y marca lo que falta antes de que alguien empiece.',
        rows: ['Mensajes, llamadas y un cuaderno', 'Una hoja de pedido, igual para todos', 'La hoja llena de cada pedido', 'Lo que confirmas con el cliente'],
        sample: {
          title: 'Hoja de pedido, a partir de un mensaje',
          done: ['Producto: 40 cajas grandes, igual que la última vez.', 'Para cuándo: el viernes.', 'Cliente: David, ya está en tu lista.'],
          needs: 'El mensaje no dice si lo recoge o se lo llevas. Pregúntale antes de cargar.',
        },
        jobs: [
          'Pasar cada pedido a la misma hoja',
          'Mantener al día la lista de lo que hay que reponer',
          'Seguir piezas y paquetes en un solo lugar',
          'Comparar precios de proveedores',
        ],
      },
      {
        id: 'operaciones',
        was: 'trabajo',
        name: 'Operaciones',
        title: 'Un reporte con tu propia voz.',
        body: 'Graba un minuto en tu teléfono antes de irte. La IA escribe el reporte para tu archivo y una nota corta para el cliente.',
        rows: ['Un teléfono que graba', 'Un reporte con el formato que te gusta', 'El reporte y una nota para el cliente, en español o en inglés', 'Lo que ve el cliente'],
        sample: {
          title: 'Calentador de agua, terminado hoy',
          done: ['Lo que hiciste, en el orden en que lo dijiste.', 'Las piezas usadas, en una lista.', 'Una nota para el cliente, en inglés.'],
          needs: 'Dijiste que la llave de paso está vieja. ¿Eso va en la nota del cliente?',
        },
        jobs: [
          'Escribir el reporte del trabajo con tu voz',
          'Planear el horario de la semana',
          'Resumir un documento largo de licitación',
          'Llevar el mantenimiento de camiones y equipos',
        ],
      },
      {
        id: 'servicio-al-cliente',
        was: 'clientes',
        name: 'Servicio al cliente',
        title: 'El correo del lunes, ya clasificado.',
        body: 'La IA separa el correo del fin de semana en tres grupos, según tus reglas, y redacta las respuestas fáciles. Las difíciles quedan arriba, para ti.',
        rows: [
          'Tu correo, con la parte de IA todavía desactivada',
          'Tres grupos, según tus reglas',
          'Borradores de las fáciles, y las difíciles arriba',
          'Qué se envía, y cómo contestar las difíciles',
        ],
        sample: {
          title: 'Lunes, 8:00\u00a0a.\u00a0m.',
          done: ['Contestar hoy: cuatro mensajes, con borrador.', 'Pueden esperar: nueve.', 'Nada que hacer: 22.'],
          needs: 'Un cliente está molesto por una factura. Llámalo antes de escribirle.',
        },
        jobs: [
          'Clasificar el correo del lunes',
          'Convertir mensajes de voz en una lista de llamadas',
          'Tener una lista de las renovaciones que vienen',
          'Pedir a los clientes los papeles que faltan',
        ],
      },
      {
        id: 'finanzas',
        was: 'dinero',
        name: 'Finanzas',
        title: 'Listo para tu contador.',
        body: 'Tu programa de facturación y tu banco hacen las cuentas. La IA reúne los reportes que pide tu contador, marca lo que falta y escribe la portada.',
        rows: [
          'Facturación, la app del banco y un lector de tarjetas',
          'Una carpeta y una lista de control al mes',
          'Los reportes que te pide, y un borrador de ganancias y pérdidas',
          'Qué envías, y cuándo',
        ],
        sample: {
          title: 'Noviembre, para tu contador',
          done: [
            'Estados de cuenta del banco y de la tarjeta: en la carpeta.',
            'Ingresos y gastos: separados por tipo.',
            'Ganancias y pérdidas: marcado “Borrador, para tu contador”.',
          ],
          needs: 'Dos pagos con tarjeta no tienen recibo. ¿De qué fueron?',
        },
        note: 'Así tus papeles quedan en orden. Tu contador decide qué está bien y te asesora con los impuestos.',
        jobs: [
          'Dejar el mes listo para tu contador',
          'Dar seguimiento a las facturas atrasadas',
          'Ver qué trabajos dejaron ganancia',
          'Separar los recibos por tipo',
          'Ver el efectivo de los próximos 30 días',
        ],
      },
      {
        id: 'recursos-humanos',
        was: 'equipo',
        name: 'Recursos humanos',
        title: 'Lo que enseñas queda por escrito.',
        body: 'Explica una tarea una vez, en voz alta. La IA escribe los pasos en español y en inglés. Tú los corriges, y la próxima persona que contrates lee la misma página.',
        rows: ['Lo que sabes de memoria', 'Una página por tarea, todas en una carpeta', 'Los pasos, en español y en inglés', 'Cuándo están bien los pasos, y quién los aprende'],
        sample: {
          title: 'Cómo cerramos el local',
          done: ['Ocho pasos, en el orden en que los dijiste.', 'Español e inglés, lado a lado.', 'Una línea para firmar cuando alguien ya lo aprendió.'],
          needs: 'Te saltaste la caja. ¿Quién la cuenta, y cuándo?',
        },
        note: 'La IA nunca decide a quién se contrata, cuánto se le paga ni quién se va. Eso lo decide una persona.',
        jobs: [
          'Dejar por escrito cómo se hace una tarea',
          'Ver horas que parecen equivocadas antes de la nómina',
          'Avisar antes de que venza una licencia',
          'Escribir un anuncio de empleo en dos idiomas',
          'Contestar preguntas con tu propio manual',
          'Planear la primera semana de alguien nuevo',
        ],
      },
      {
        id: 'gerencia',
        was: 'escritorio',
        name: 'Gerencia',
        title: 'Tu semana en una página.',
        body: 'Cuatro herramientas te envían cuatro reportes. La IA pone en una página los pocos números que miras y dice de dónde salió cada uno.',
        rows: [
          'Cuatro herramientas con cuatro reportes',
          'Los pocos números que quieres ver cada semana',
          'Una página cada lunes, con la fuente de cada número',
          'Qué hacer con lo que ves',
        ],
        sample: {
          title: 'La semana, en una página',
          done: ['Dinero que entró, y dinero que te deben.', 'Trabajos terminados, y trabajos agendados.', 'Cotizaciones enviadas, y cuántos días tiene cada una.'],
          needs: 'Tres cotizaciones tienen más de dos semanas. ¿Quién llama?',
        },
        jobs: [
          'Poner la semana en una página',
          'Planear tu lunes',
          'Pedir una segunda opinión sobre una decisión',
          'Preparar una página antes de una reunión importante',
          'Encontrar lo que sea en tus propios archivos',
        ],
      },
    ],
    base: {
      id: 'cimientos',
      h2: 'Seis preguntas sostienen todas las áreas.',
      body: 'Las repasamos contigo antes de darle un trabajo a la IA. Si una todavía no tiene respuesta, empezamos por ahí.',
      questions: [
        { q: '¿Qué trabajo hace todas las semanas?', a: 'Un trabajo, con nombre. “Ayudar en general” no cuenta.' },
        { q: '¿Conoce tu negocio?', a: 'Tus servicios, tus horarios y la forma en que les hablas a tus clientes.' },
        { q: '¿Es segura?', a: 'Cada persona entra con su propia cuenta, y ya decidiste lo que la IA nunca ve.' },
        { q: '¿Es el plan correcto?', a: 'Cubre a las personas que la usan, y no pagas dos veces por lo mismo.' },
        { q: '¿El trabajo se guarda en un lugar que es de la empresa?', a: 'En una cuenta de la empresa, no en la de una persona.' },
        { q: '¿Tu equipo puede manejarla sin ti?', a: 'Alguien más sabe usarla, corregirla y apagarla.' },
      ],
      coverage: 'Esto no es una revisión de seguridad, legal ni de cumplimiento normativo.',
      card: {
        h3: 'Primero buscamos lo que pagas dos veces.',
        body: 'No vendemos software, y ninguna empresa de software nos paga. Te lo damos por escrito: qué conservar, qué activar y qué puedes cancelar.',
        title: 'Lo que pagas con tu tarjeta',
        rows: [
          { tool: 'Correo y archivos', verdict: 'Se queda. Activa la parte de IA.' },
          { tool: 'Facturación', verdict: 'Se queda. Activa los recordatorios.' },
          { tool: 'Página de citas', verdict: 'Se queda. Agrega el español.' },
          { tool: 'App de IA para escribir', verdict: 'Se cancela. Tu correo ya lo hace.', cut: true },
        ],
        added: { label: 'Herramientas nuevas', value: 'Ninguna' },
      },
      pick: 'Trabajos para tecnología, la base de todas las áreas. Márcalos también.',
      jobs: [
        'Encontrar las herramientas que pagas dos veces',
        'Anotar quién puede entrar a cada cuenta',
        'Decidir dónde se guarda el trabajo',
        'Escribir lo que la IA nunca ve',
      ],
    },
    list: {
      id: 'lista',
      h2: 'Tu lista. Elige uno para empezar.',
      body: 'Con un trabajo basta para empezar. Los demás esperan aquí.',
      title: 'Mi lista',
      pick: '¿Cuál va primero?',
      first: 'Empieza aquí',
      empty: 'Todavía no hay nada. Abre un área y marca un trabajo.',
      open: 'Abre el plano',
      copy: 'Copiar mi lista',
      copied: 'Copiada. Pégala en una nota o en un mensaje para ti.',
      failed: 'Tu navegador no nos dejó copiarla. Toma una captura de pantalla.',
      note: 'Nada de lo que marcas se guarda ni se envía. Copia tu lista antes de cerrar la página.',
      text: { title: 'Mi lista, de dipriva.com/es/ia', first: 'Empieza aquí', then: 'Después' },
    },
    help: {
      h2: 'Cuando quieras ayuda, tú decides cuánta.',
      items: [
        {
          title: 'Empieza con una revisión gratuita.',
          body: 'Abre una herramienta que ya pagas y comparte tu pantalla. La vemos contigo durante 30 minutos y te damos la respuesta por escrito.',
          link: 'Cómo va la revisión',
          to: 'toolsCheck',
        },
        {
          title: 'Después, deja listo el primer trabajo.',
          body: 'Lo haces tú con un plan escrito, lo hacemos juntos en persona, o lo hacemos por ti.',
          link: 'Mira las tres soluciones',
          to: 'solutions',
        },
        {
          title: 'O aprende junto a otros dueños.',
          body: 'En el Taller para Dueños de Negocio repasas tus propias herramientas y te llevas una lista escrita de qué activar primero.',
          link: 'Lo que hacemos en la sala',
          to: 'workshop',
        },
      ],
      promise: 'Te decimos por escrito si no nos necesitas.',
      limits:
        'Hay cosas que dejamos a otros: la asesoría legal y de impuestos, los temas de crédito y las revisiones de seguridad. Te ayudamos a tener tus papeles listos, y tu abogado y tu contador siguen desde ahí.',
    },
    closing: { h2: 'Elige un trabajo. Vemos la herramienta juntos.', body: 'Trae el trabajo que le darías primero. 30 minutos, en línea, y la respuesta por escrito.' },
  },
};
