export const log = (message, level = 'info') => {
  fetch('/log', {
    method: 'POST',
    body: JSON.stringify({ message, level, timestamp: new Date().toISOString() }),
    headers: { 'Content-Type': 'application/json' },
  });
};
