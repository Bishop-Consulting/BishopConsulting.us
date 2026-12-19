'use client';

import { createContext, FormEvent, RefObject, useContext, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

const recipient = 'service@bishopconsulting.us';
const formEndpoint = 'https://formsubmit.co/ajax/' + recipient;

export const ConsultationContext = createContext<(() => void) | undefined>(undefined);

export function ConsultationButton() {
  const open = useContext(ConsultationContext);
  return <button type="button" className="button" aria-haspopup="dialog" onClick={open}>Request a consultation <ArrowRight aria-hidden="true" /></button>;
}

export function QuoteButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        Request a free quote <ArrowRight aria-hidden="true" />
      </button>
      <ConsultationModal dialog={dialog} quote />
    </>
  );
}

type ConsultationModalProps = {
  dialog: RefObject<HTMLDialogElement>;
  industry?: string;
  quote?: boolean;
};

export default function ConsultationModal({ dialog, industry, quote = false }: ConsultationModalProps) {
  const id = quote ? 'quote' : 'consultation';
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [phoneRequired, setPhoneRequired] = useState(false);

  function emailRequest(link: HTMLAnchorElement) {
    const form = link.closest('form');
    if (!form) return;
    const fields = new FormData(form);
    const body = ['name', 'email', 'phone', 'business', 'industry', 'contactPreference', 'message']
      .filter(key => fields.get(key))
      .map(key => `${key === 'contactPreference' ? 'Preferred contact' : key[0].toUpperCase() + key.slice(1)}: ${fields.get(key)}`)
      .join('\r\n');
    link.href = `mailto:${recipient}?subject=${encodeURIComponent(String(fields.get('_subject')))}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    if (formData.get('_honey')) return;
    formData.set('_replyto', String(formData.get('email')).trim());
    setStatus('sending');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') throw new Error('Submission failed');
      form.reset();
      setPhoneRequired(false);
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timer);
    }
  }

  return (
    <dialog id={id} ref={dialog} aria-labelledby={id + '-title'}
      onClose={() => { if (status === 'sent') setStatus('idle'); }}>
      <div className="dialog-tools"><button className="dismiss" aria-label={`Close ${id} form`} onClick={() => dialog.current?.close()}><X /></button></div>
      <h2 id={id + '-title'}>{quote ? 'Request a free quote' : 'Request a consultation'}</h2>
      {status === 'sent' ? (
        <p role="status">Request sent. We will follow up soon.</p>
      ) : (
        <form className="consultation-form" method="post" action={`https://formsubmit.co/${recipient}`} onSubmit={handleSubmit}>
          <input type="hidden" name="_subject" value={quote ? 'Bishop Consulting free quote request' : 'Bishop Consulting consultation request'} />
          <input type="hidden" name="_template" value="table" />
          <label hidden aria-hidden="true">
            Leave this field empty
            <input name="_honey" type="text" tabIndex={-1} autoComplete="off" />
          </label>
          <label>
            Name
            <input name="name" autoComplete="name" type="text" required />
          </label>
          <label>
            Email
            <input name="email" autoComplete="email" type="email" required />
          </label>
          <label>
            Phone
            <input name="phone" autoComplete="tel" type="tel" required={phoneRequired} />
          </label>
          <label>
            Business
            <input name="business" autoComplete="organization" type="text" />
          </label>
          <label>
            Industry
            <input name="industry" key={industry} defaultValue={industry || ""} type="text" placeholder="Electrical, plumbing, real estate, operations..." />
          </label>
          <label>
            Preferred contact
            <select name="contactPreference" defaultValue="Email" onChange={e => setPhoneRequired(e.target.value === 'Phone')}>
              <option>Email</option>
              <option>Phone</option>
              <option>Either</option>
            </select>
          </label>
          <label className="consultation-wide">
            {quote ? 'Project details' : 'What can we help with?'}
            <textarea name="message" rows={4} required placeholder={quote ? 'What would you like to change? Include your current software and any deadlines.' : undefined} />
          </label>
          {status === 'error' && <p role="alert">
            We couldn&rsquo;t confirm delivery. Try again or <a href={'mailto:' + recipient} onClick={e => emailRequest(e.currentTarget)}>open your request in your email app</a> and send it to {recipient}.
          </p>}
          <button className="button" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send request'} <ArrowRight />
          </button>
        </form>
      )}
    </dialog>
  );
}
