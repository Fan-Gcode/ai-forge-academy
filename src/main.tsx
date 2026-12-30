import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './styles/theme.css';
import './styles/motion.css';
import './styles/layout.css';
import './styles/slides.css';
import './styles/visual-labs.css';
import './styles/visual-labs-tech.css';
import './styles/visual-labs-extra.css';
import './styles/editorial-art.css';
import './styles/mobile.css';
import './styles/practice.css';
import './styles/model-guide.css';

import { App } from './App';

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
