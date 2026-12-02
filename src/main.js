import './app.css';
import App from './App.svelte';

try {
  localStorage.removeItem('lt-ads-v1');
} catch (e) {}
if (typeof caches !== 'undefined') caches.delete('lt-ads').catch(() => {});

const app = new App({ target: document.getElementById('app') });

export default app;
