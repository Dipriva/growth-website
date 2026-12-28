/**
 * The unsubscribe button. The code in the address is the id of the person's row in the dipriva-leads
 * database: random, with no name or email in it. Nothing is sent until a person presses the button,
 * because mail programs open links by themselves to check them. With no endpoint (a test build) the
 * button shows the thank-you line without sending.
 */
const CODE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function init(root: HTMLElement) {
  const button = root.querySelector<HTMLButtonElement>('[data-stop]')!;
  const label = button.textContent;
  const failed = root.querySelector<HTMLElement>('[data-failed]')!;
  const endpoint = root.dataset.endpoint ?? '';
  const code = (new URLSearchParams(window.location.search).get('id') ?? '').trim().toLowerCase();

  const show = (name: 'done' | 'unknown') => {
    for (const part of root.querySelectorAll<HTMLElement>('[data-part]')) part.hidden = part.dataset.part !== name;
  };
  /** After a press the button is gone, so the answer takes its place for the keyboard and for screen readers. */
  const answer = (name: 'done' | 'unknown') => {
    show(name);
    root.querySelector<HTMLElement>(`[data-part="${name}"]`)!.focus({ preventScroll: true });
  };

  if (!CODE.test(code)) {
    show('unknown');
    return;
  }
  // Someone who would rather read this in the other language keeps the link that makes it work.
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-lang-switch]')) link.search = `?id=${code}`;

  button.addEventListener('click', async () => {
    failed.hidden = true;
    if (!endpoint) {
      root.querySelector<HTMLElement>('[data-dry-run]')?.removeAttribute('hidden');
      answer('done');
      return;
    }
    button.disabled = true;
    button.textContent = button.dataset.sending!;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: code }),
      });
      if (response.ok) answer('done');
      else if (response.status === 404) answer('unknown');
      else failed.hidden = false;
    } catch {
      failed.hidden = false;
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}

document.querySelectorAll<HTMLElement>('[data-stop-emails]').forEach(init);
