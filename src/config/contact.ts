/**
 * Contact & Project Leadership Configuration
 *
 * =================================================================================
 * 📍 WHERE TO CONFIGURE YOUR ACTUAL EMAIL ADDRESS:
 * =================================================================================
 * You can configure the actual email address in ONE of two ways:
 *
 * 1. VIA ENVIRONMENT VARIABLE (.env file) [Recommended]:
 *    Create or edit `.env` in the root of the project:
 *      VITE_CONTACT_EMAIL=your-real-email@domain.com
 *      VITE_DPO_EMAIL=dpo-or-privacy@domain.com
 *
 * 2. DIRECTLY IN THIS FILE:
 *    Change `projectLeaderEmail` in the `CONTACT_CONFIG` object below.
 *
 *
 * =================================================================================
 * 🚀 HOW REAL EMAIL DELIVERY WORKS:
 * =================================================================================
 * 1. Web3Forms (Recommended for Production & Local):
 *    - Go to https://web3forms.com and enter your email address.
 *    - An Access Key UUID will immediately be emailed to you.
 *    - Add it to your `.env` file:
 *        VITE_WEB3FORMS_KEY=your-access-key-uuid
 *    - On GitHub Actions (production deploy), add `VITE_WEB3FORMS_KEY` to:
 *        Repository Settings -> Secrets and variables -> Actions
 *    - Free forever (250 submissions/month), SSL verified, never blocked by ISPs.
 *
 * 2. Formspree (Alternative):
 *    - If you use Formspree (https://formspree.io), create a form in your dashboard
 *      and set `formspreeFormId` below or `VITE_FORMSPREE_ID=your_id` in `.env`.
 *
 * 3. FormSubmit (Fallback):
 *    - Submissions are dispatched to FormSubmit (https://formsubmit.co/ajax/{email}).
 *    - First message requires clicking "Activate Form" in confirmation email.
 *    - Note: Some ISPs or firewalls (like Balticom) sinkhole formsubmit.co.
 *
 * 4. Custom Server API:
 *    - Set `customEndpoint` below or `VITE_CONTACT_FORM_ENDPOINT=...` in `.env`.
 * =================================================================================
 */

export interface ContactConfig {
  /** The primary recipient email address for contact inquiries */
  projectLeaderEmail: string;

  /** Data Protection Officer email for GDPR & privacy requests */
  dpoEmail: string;

  /** Optional Formspree form ID (e.g. "xpwzabcd") - Recommended for production */
  formspreeFormId?: string;

  /** Optional Web3Forms Access Key (e.g. "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx") */
  web3FormsKey?: string;

  /** Optional custom POST endpoint URL */
  customEndpoint?: string;

  /** Official social links for the project */
  socialLinks: Array<{
    name: string;
    icon: string;
    url: string;
  }>;
}

export const CONTACT_CONFIG: ContactConfig = {
  // ─── ✏️ PUT YOUR ACTUAL EMAIL ADDRESS HERE ──────────────────────────────────
  projectLeaderEmail:
    (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() ||
    'maksym.ihnatiev_1@rtu.lv',

  // ─── ✏️ DATA PROTECTION OFFICER EMAIL ───────────────────────────────────────
  dpoEmail:
    (import.meta.env.VITE_DPO_EMAIL as string | undefined)?.trim() ||
    'info@safepathways.eu',

  // ─── (RECOMMENDED) FORMSPREE FORM ID ───────────────────────────────────────
  // Create a free form at https://formspree.io to bypass ISP / corporate DNS filters
  formspreeFormId:
    (import.meta.env.VITE_FORMSPREE_ID as string | undefined)?.trim() || '',

  // ─── (ALTERNATIVE) WEB3FORMS ACCESS KEY ────────────────────────────────────
  // Instant key at https://web3forms.com
  web3FormsKey:
    (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || '',

  // ─── (OPTIONAL) CUSTOM BACKEND URL ─────────────────────────────────────────
  customEndpoint:
    (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() || '',

  // ─── SOCIAL MEDIA LINKS ───────────────────────────────────────────────────
  socialLinks: [
    { name: 'Twitter/X', icon: '𝕏', url: 'https://x.com' },
    { name: 'LinkedIn', icon: 'in', url: 'https://linkedin.com' },
    { name: 'YouTube', icon: '▶', url: 'https://youtube.com' },
  ],
};

/**
 * Returns the resolved endpoint URL and the provider type for form submission.
 */
export function getContactEndpoint(): {
  url: string;
  provider: 'custom' | 'formspree' | 'web3forms' | 'formsubmit';
} {
  if (CONTACT_CONFIG.customEndpoint) {
    return { url: CONTACT_CONFIG.customEndpoint, provider: 'custom' };
  }

  if (CONTACT_CONFIG.web3FormsKey) {
    return {
      url: 'https://api.web3forms.com/submit',
      provider: 'web3forms',
    };
  }

  if (CONTACT_CONFIG.formspreeFormId) {
    return {
      url: `https://formspree.io/f/${encodeURIComponent(CONTACT_CONFIG.formspreeFormId)}`,
      provider: 'formspree',
    };
  }

  return {
    url: `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_CONFIG.projectLeaderEmail)}`,
    provider: 'formsubmit',
  };
}
