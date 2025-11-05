import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import App from '../../Employee-list-lab/src/components/App';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
)