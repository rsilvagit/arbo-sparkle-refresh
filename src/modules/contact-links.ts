import { trackEmailClickConversion } from './analytics';
import { WHATSAPP_NUMBER } from './config';
import { sendTrackingSession } from './tracking';

// Rastreia cliques nos links de e-mail (mailto:) e links de WhatsApp (wa.me).
// Presente na seção de contato da home e de todas as páginas de serviço.
export function initContactLinks(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', () => trackEmailClickConversion());
  });

  document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me"]').forEach(link => {
    try {
      const url = new URL(link.href);
      url.pathname = `/${WHATSAPP_NUMBER}`;
      link.href = url.toString();
    } catch {
      // Keep original href if URL parsing fails.
    }

    link.addEventListener('click', () => sendTrackingSession());
  });
}
