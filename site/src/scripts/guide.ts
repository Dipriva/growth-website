/**
 * The floor plan on /ai/ and /es/ia/, a room for each team. The rooms work as tabs, the ticked jobs fill a list, and the
 * list can be copied. Without this script every room is open and every link still goes to its place.
 *
 * Nothing here is stored or sent, and no analytics event says what someone ticked. The page promises
 * that in words, so it has to stay true.
 */
type Words = { one: string; many: string; copied: string; failed: string; text: { title: string; first: string; then: string } };

function init(root: HTMLElement) {
  const words: Words = JSON.parse(root.dataset.words!);
  const find = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The rooms.
  const plan = find('[data-rooms]');
  const tabs = [...plan.querySelectorAll<HTMLAnchorElement>('a')];
  const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1))!);
  const nextName = find('[data-next-name]');
  const switches = document.querySelectorAll<HTMLAnchorElement>('a[data-lang-switch]');
  let open = Number(root.dataset.open);

  plan.setAttribute('role', 'tablist');
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    panels[i].tabIndex = -1;
  });

  const show = (room: number) => {
    open = room;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === room));
      tab.tabIndex = i === room ? 0 : -1;
      panels[i].hidden = i !== room;
    });
    nextName.textContent = tabs[(room + 1) % tabs.length].dataset.name!;
    // The other language opens the same room.
    for (const link of switches) link.hash = tabs[room].dataset.other!;
  };

  /** Bring a sheet to the top, unless its first lines can already be read: below the header, above the fold. */
  const bring = (panel: HTMLElement) => {
    const { top } = panel.getBoundingClientRect();
    if (top >= 80 && top < window.innerHeight * 0.6) return;
    panel.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  };

  /** Someone picked a room: its address goes in the bar, so the link to it can be sent. */
  const pick = (room: number) => {
    show(room);
    window.history.replaceState(null, '', tabs[room].hash);
  };

  tabs.forEach((tab, i) =>
    tab.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      pick(i);
      bring(panels[i]);
    }),
  );
  plan.addEventListener('keydown', (event) => {
    const last = tabs.length - 1;
    // Two rooms to a row, so up and down move by two.
    const to = { ArrowRight: open + 1, ArrowLeft: open - 1, ArrowDown: open + 2, ArrowUp: open - 2, Home: 0, End: last }[event.key];
    if (event.key === ' ') {
      event.preventDefault();
      bring(panels[open]);
    }
    if (to === undefined) return;
    event.preventDefault();
    if (to < 0 || to > last) return;
    pick(to);
    tabs[to].focus();
  });
  find('[data-next]').addEventListener('click', () => {
    pick((open + 1) % tabs.length);
    panels[open].focus({ preventScroll: true });
    bring(panels[open]);
  });

  // The address in the bar, or the one the team had on the first day.
  const asked = () => tabs.findIndex((tab) => [tab.hash, `#${tab.dataset.was}`].includes(window.location.hash));
  const land = (room: number) => {
    show(room);
    panels[room].scrollIntoView({ block: 'start' });
  };
  show(open);
  if (asked() >= 0) land(asked());
  window.addEventListener('hashchange', () => {
    if (asked() >= 0) land(asked());
  });

  // The list. `picked` keeps the order in which the jobs were ticked.
  const boxes = [...root.querySelectorAll<HTMLInputElement>('input[data-job]')];
  const picked = boxes.filter((box) => box.checked);
  let first: HTMLInputElement | undefined = picked[0];
  const rows = find('[data-rows]');
  const template = find('[data-row]') as unknown as HTMLTemplateElement;
  const copied = find('[data-copied]');

  const row = (box: HTMLInputElement) => {
    const item = template.content.cloneNode(true) as DocumentFragment;
    const radio = item.querySelector('input')!;
    radio.checked = box === first;
    radio.addEventListener('change', () => (first = box));
    item.querySelector('[data-row-job]')!.textContent = box.dataset.job!;
    item.querySelector('[data-row-room]')!.textContent = box.dataset.room!;
    return item;
  };

  const render = () => {
    const n = picked.length;
    rows.replaceChildren(...picked.map(row));
    find('[data-empty]').hidden = n > 0;
    find('[data-filled]').hidden = n === 0;
    find('[data-see]').hidden = n === 0;
    find('[data-status]').textContent = n === 0 ? '' : n === 1 ? words.one : words.many.replace('{n}', String(n));
    copied.textContent = '';
    tabs.forEach((tab, i) => {
      const count = tab.querySelector<HTMLElement>('[data-count]')!;
      const here = picked.filter((box) => box.dataset.index === String(i)).length;
      count.textContent = here ? String(here) : '';
      count.hidden = here === 0;
    });
  };

  for (const box of boxes) {
    box.addEventListener('change', () => {
      if (box.checked) picked.push(box);
      else picked.splice(picked.indexOf(box), 1);
      if (!first?.checked) first = picked[0];
      render();
    });
  }
  render();

  find('[data-copy]').addEventListener('click', async () => {
    const line = (box: HTMLInputElement) => `${box.dataset.job} (${box.dataset.room})`;
    const rest = picked.filter((box) => box !== first);
    const text = [words.text.title, '', `${words.text.first}:`, line(first!), ...(rest.length ? ['', `${words.text.then}:`, ...rest.map((box) => `- ${line(box)}`)] : [])];
    copied.textContent = '';
    try {
      await navigator.clipboard.writeText(text.join('\n'));
      copied.textContent = words.copied;
    } catch {
      copied.textContent = words.failed;
    }
  });
}

document.querySelectorAll<HTMLElement>('[data-guide]').forEach(init);
