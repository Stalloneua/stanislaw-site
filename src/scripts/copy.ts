// "Copy bio": puts the short bio on the clipboard and says whether it worked.
export function initCopy() {
  const button = document.querySelector<HTMLButtonElement>('[data-copy-bio]');
  const source = document.querySelector<HTMLElement>('[data-bio]');
  const state = document.querySelector<HTMLElement>('[data-copy-state]');
  if (!button || !source || !state || !navigator.clipboard) return;
  let timer = 0;
  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText((source.textContent ?? '').trim());
      state.textContent = button.dataset.done ?? '';
    } catch {
      state.textContent = button.dataset.fail ?? '';
    }
    timer = window.setTimeout(() => {
      state.textContent = '';
    }, 4000);
  });
}
