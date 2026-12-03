import { useState } from 'react';

// Caps how many list items render at once, with a "show more" stepper, so large lists don't
// mount hundreds of cards in one go. Starts again from the first page whenever `resetKey`
// changes (the filters or the sort changed), but not on unrelated re-renders such as
// toggling a question's progress.
export function usePagination(total: number, { pageSize = 50, resetKey = '' } = {}) {
  const [shown, setShown] = useState({ key: resetKey, count: pageSize });
  const count = shown.key === resetKey ? shown.count : pageSize;

  const visible = Math.min(count, total);
  return {
    visible,
    hasMore: visible < total,
    remaining: total - visible,
    showMore: () => setShown({ key: resetKey, count: count + pageSize }),
    showAll: () => setShown({ key: resetKey, count: total }),
  };
}
