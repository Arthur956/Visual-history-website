// Meeting-request forms. If PUBLIC_FORM_ENDPOINT is set, the form POSTs there and
// only thanks the visitor once the endpoint has accepted the request. Otherwise it
// opens a pre-filled email and says plainly that nothing has been sent yet.
import { contactEmail, formEndpoint } from '../routes';

const labels: Record<string, string> = { name: 'Name', email: 'Email', org: 'Organisation', role: 'Role', site: 'Site', message: 'Message' };

function mailto(data: FormData) {
  const body = Object.entries(labels)
    .map(([key, label]) => `${label}: ${String(data.get(key) ?? '').trim()}`)
    .join('\n');
  const subject = `Vision meeting request: ${String(data.get('org') ?? '').trim()}`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

document.querySelectorAll<HTMLFormElement>('form[data-meeting-form]').forEach((form) => {
  const root = form.closest('[data-form-root]');
  const sent = root?.querySelector<HTMLElement>('[data-form-sent]');
  const error = root?.querySelector<HTMLElement>('[data-form-error]');
  const draft = root?.querySelector<HTMLElement>('[data-form-draft]');
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (error) error.hidden = true;

    if (!formEndpoint) {
      window.location.href = mailto(data);
      if (draft) draft.hidden = false;
      return;
    }

    if (submit) submit.disabled = true;
    try {
      const res = await fetch(formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      if (error) error.hidden = false;
      return;
    } finally {
      if (submit) submit.disabled = false;
    }

    form.hidden = true;
    if (sent) {
      sent.hidden = false;
      sent.focus();
    }
  });
});
