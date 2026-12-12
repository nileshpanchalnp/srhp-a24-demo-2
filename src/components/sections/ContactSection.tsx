import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT, INQUIRY_TYPES, DIRECT_INQUIRIES, type InquiryType } from '../../data/pressData';

/** Dark call-to-action band (A24's "Your ticket to everything" block). */
export const ContactCta = () => (
  <section className="mt-20 md:mt-32 bg-black text-white">
    <div className="wrap grid gap-8 py-14 md:py-24 md:grid-cols-12 items-end">
      <h2 className="t-giant md:col-span-8 text-[clamp(3rem,9vw,9.5rem)]">Let’s make something together.</h2>
      <div className="md:col-span-4 md:pb-3">
        <p className="max-w-xs text-[15px] leading-relaxed text-white/75">{CONTACT.intro}</p>
        <Link to="/contact" className="btn mt-6 text-white"><span>Contact us</span></Link>
      </div>
    </div>
  </section>
);

const FIELD = 'w-full border-0 border-b border-line bg-transparent py-3 text-[16px] outline-none placeholder:text-muted focus:border-b-2 transition-[border-width]';

/** Full contact page content: details on the left, form on the right. */
export const ContactForm = () => {
  const [type, setType] = useState<InquiryType>('General');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, inquiryType: type }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || 'Something went wrong.');
      form.reset();
      setState('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setState('error');
    }
  };

  return (
    <section className="wrap pb-20 md:pb-32">
      <div className="grid gap-14 lg:grid-cols-12 border-t border-line pt-8">
        <div className="lg:col-span-5 space-y-10">
          <p className="text-[17px] md:text-[19px] leading-relaxed tracking-[-0.01em] max-w-md">{CONTACT.intro}</p>

          <div className="space-y-5 text-[15px]">
            <p>
              <span className="t-label text-muted block mb-1">Studio</span>
              {CONTACT.company}<br />{CONTACT.addressLines.map((l) => (<span key={l}>{l}<br /></span>))}
              <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="u-link text-[13px]">Open in Maps →</a>
            </p>
            <p>
              <span className="t-label text-muted block mb-1">Direct</span>
              <a href={`mailto:${CONTACT.email}`} className="u-link break-all">{CONTACT.email}</a><br />
              <a href={CONTACT.phoneHref} className="u-link">{CONTACT.phone}</a>
            </p>
          </div>

          <ul className="border-t border-line">
            {DIRECT_INQUIRIES.map((d) => (
              <li key={d.type}>
                <button type="button" onClick={() => setType(d.type)}
                  className={`group grid w-full grid-cols-[1fr_auto] gap-4 border-b border-line/20 py-4 text-left transition-opacity ${type === d.type ? '' : 'opacity-60 hover:opacity-100'}`}>
                  <span>
                    <span className="t-h3 block">{d.title}</span>
                    <span className="text-[13px] text-muted">{d.text}</span>
                  </span>
                  <span aria-hidden className="pt-1">{type === d.type ? '●' : '○'}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} className="lg:col-span-6 lg:col-start-7 space-y-7" noValidate={false}>
          <fieldset>
            <legend className="t-label text-muted mb-3">Inquiry type</legend>
            <div className="flex flex-wrap gap-2">
              {INQUIRY_TYPES.map((t) => (
                <button key={t} type="button" onClick={() => setType(t)} aria-pressed={type === t}
                  className={`border border-fg px-3.5 py-2 text-[12px] font-medium uppercase transition-colors ${type === t ? 'bg-fg text-bg' : 'hover:bg-fg/10'}`}>
                  {t}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="block"><span className="t-label text-muted">Name</span>
            <input name="name" required autoComplete="name" className={FIELD} placeholder="Your name" /></label>
          <label className="block"><span className="t-label text-muted">Email</span>
            <input name="email" type="email" required autoComplete="email" className={FIELD} placeholder="you@company.com" /></label>
          <label className="block"><span className="t-label text-muted">Message</span>
            <textarea name="message" required rows={5} className={`${FIELD} resize-y`} placeholder="Tell us about your project or request" /></label>

          <div className="flex flex-wrap items-center gap-5">
            <button type="submit" disabled={state === 'sending'} className="btn-solid">
              {state === 'sending' ? 'Sending…' : 'Send message →'}
            </button>
            {state === 'sent' && <p role="status" className="text-[14px]">Thank you. We’ll be in touch shortly.</p>}
            {state === 'error' && <p role="alert" className="text-[14px] text-red-600">{error}</p>}
          </div>
        </form>
      </div>
    </section>
  );
};
