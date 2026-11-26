import { App } from './App.js';

declare const ReactDOM: typeof import('react-dom/client');

function mount() {
  const container = document.getElementById('root');
  if (container) {
    ReactDOM.createRoot(container).render(<App />);
  }
}

if (document.readyState === 'complete') {
  mount();
} else {
  window.addEventListener('load', mount, { once: true });
}

export {};
