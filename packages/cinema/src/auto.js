/** What a plain page loads: starts every film on the page. */
import { mountFilm } from './film.js';

const start = () => document.querySelectorAll('[data-cx-scene]').forEach(root => mountFilm(root));
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
