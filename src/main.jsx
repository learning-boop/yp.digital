import { createRoot } from 'react-dom/client';
import { approvedListings } from './lib/api.js';
import { addListings } from './lib/data.js';
import './styles.css';

const root = createRoot(document.getElementById('root'));
addListings(await approvedListings());
const { default: App } = await import('./App.jsx');
root.render(<App />);
