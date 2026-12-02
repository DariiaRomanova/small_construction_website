import { acceptedReceipt, validateForm } from '../data/form';
import type { FormField } from '../data/types';

for (const form of document.querySelectorAll<HTMLFormElement>(
  '[data-contact-form]',
)) {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const result = form.querySelector<HTMLElement>('[data-form-result]');
  if (!button || !result) continue;
  const idleLabel = button.textContent;
  let sending = false;
  let requestId = '';
  let requestValues = '';
  const snapshot = (target: HTMLFormElement = form) =>
    JSON.stringify(
      [...new FormData(target)].filter(([key]) => key !== 'request_id'),
    );
  const defaults = form.cloneNode(true) as HTMLFormElement;
  defaults.reset();
  let initialValues = snapshot(defaults);
  const updateDirty = () => {
    form.dataset['dirty'] = String(snapshot() !== initialValues);
  };
  form.addEventListener('input', updateDirty);
  form.addEventListener('change', updateDirty);
  // Includes autofill and values restored by browser history.
  window.addEventListener('pageshow', updateDirty);
  updateDirty();
  form.noValidate = true;

  const showErrors = (errors: readonly FormField[]) => {
    for (const field of [
      'municipality',
      'services',
      'description',
      'contact',
    ] as const) {
      const error = form.querySelector<HTMLElement>(`[data-error="${field}"]`);
      if (error) error.hidden = !errors.includes(field);
      const controls = form.querySelectorAll<HTMLElement>(`[name="${field}"]`);
      for (const control of controls) {
        if (errors.includes(field))
          control.setAttribute('aria-invalid', 'true');
        else control.removeAttribute('aria-invalid');
        if (field === 'services')
          control.setAttribute(
            'aria-describedby',
            'services-hint services-error',
          );
      }
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const errors = validateForm({
      municipality: get('municipality'),
      services: data.getAll('services').map(String),
      description: get('description'),
      contact: get('contact'),
      name: get('name'),
    });
    showErrors(errors);
    result.textContent = '';
    if (errors.length) {
      form.querySelector<HTMLElement>(`[name="${errors[0]}"]`)?.focus();
      return;
    }
    const values = snapshot();
    if (!requestId || values !== requestValues) {
      requestId = crypto.randomUUID();
      requestValues = values;
    }
    data.set('request_id', requestId);
    for (const key of ['municipality', 'description', 'contact', 'name'])
      data.set(key, get(key));
    sending = true;
    button.disabled = true;
    button.textContent = form.dataset['sending'] ?? '';
    form.setAttribute('aria-busy', 'true');
    result.dataset['state'] = 'sending';
    result.textContent = form.dataset['sending'] ?? '';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        credentials: 'omit',
        redirect: 'error',
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || !acceptedReceipt(await response.json()))
        throw new Error('Receipt unconfirmed');
      // Do not erase changes made while a request was in flight.
      if (snapshot() === values) {
        form.reset();
        initialValues = snapshot();
      }
      updateDirty();
      requestId = '';
      result.dataset['state'] = 'success';
      result.textContent = form.dataset['success'] ?? '';
    } catch {
      updateDirty();
      result.dataset['state'] = 'error';
      result.textContent = form.dataset['failure'] ?? '';
    } finally {
      sending = false;
      button.disabled = false;
      button.textContent = idleLabel;
      form.removeAttribute('aria-busy');
    }
  });
}
