// One place that answers "does this visitor want less motion?"
const query = matchMedia('(prefers-reduced-motion: reduce)');
export const calm = () => query.matches;
export const onCalmChange = (fn: () => void) => query.addEventListener('change', fn);
