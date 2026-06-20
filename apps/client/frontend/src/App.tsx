import { BrowserRouter } from 'react-router-dom';
import { Routes } from './app/router';
import { Providers } from './app/providers';

export function App() {
  return (
    <Providers>
      <BrowserRouter>
        <Routes />
      </BrowserRouter>
    </Providers>
  );
}

