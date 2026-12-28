/**
 * The page behind the unsubscribe link in our emails. Each link ends in one person's code, and the
 * page has one button. {email} is where the public address goes.
 */
import type { Lang } from './copy';

type Localized = {
  meta: { title: string; description: string };
  crumb: string;
  h1: readonly [string, string];
  sub: string;
  button: string;
  sending: string;
  done: string;
  after: string;
  mistake: string;
  signUpAgain: string;
  /** The code is missing, broken, or not on our list. */
  unknown: string;
  failed: string;
  noscript: string;
  /** Subject line of the email a person can send instead. */
  subject: string;
  dryRun: string;
};

export const stopEmails: Record<Lang, Localized> = {
  en: {
    meta: { title: 'Stop Our Emails | Dipriva', description: 'Unsubscribe from the emails Dipriva sends, with one button.' },
    crumb: 'Stop our emails',
    h1: ['Stop getting ', 'our emails.'],
    sub: 'This takes you off our email list. You won’t hear from us about the workshop or anything else.',
    button: 'Stop the emails',
    sending: 'One moment',
    done: 'Done. You’re off our list.',
    after: 'We won’t email you again, unless you write to us or sign up again.',
    mistake: 'Pressed it by mistake?',
    signUpAgain: 'Sign up again',
    unknown: 'We don’t recognize this link. Open it again from the email, or write to {email} and we’ll take you off the list.',
    failed: 'That didn’t work. Try again, or write to {email} and we’ll take you off the list.',
    noscript: 'This button needs JavaScript. Write to {email} and we’ll take you off the list.',
    subject: 'Unsubscribe',
    dryRun: 'Test copy: nothing was sent.',
  },
  es: {
    meta: { title: 'No más correos | Dipriva', description: 'Date de baja de los correos que envía Dipriva, con un solo botón.' },
    crumb: 'No más correos',
    h1: ['Deja de recibir ', 'nuestros correos.'],
    sub: 'Con esto sales de nuestra lista de correos. No te escribiremos sobre el taller ni sobre nada más.',
    button: 'No quiero más correos',
    sending: 'Un momento',
    done: 'Listo. Ya no estás en nuestra lista.',
    after: 'No te escribiremos más, a menos que nos escribas o te apuntes de nuevo.',
    mistake: '¿Fue un error?',
    signUpAgain: 'Apúntate de nuevo',
    unknown: 'No reconocemos este enlace. Ábrelo otra vez desde el correo, o escribe a {email} y te sacamos de la lista.',
    failed: 'No funcionó. Inténtalo de nuevo, o escribe a {email} y te sacamos de la lista.',
    noscript: 'Este botón necesita JavaScript. Escribe a {email} y te sacamos de la lista.',
    subject: 'Darme de baja',
    dryRun: 'Copia de prueba: no se envió nada.',
  },
};
