import { jsx as _jsx } from "react/jsx-runtime";
import { BrowserRouter } from 'react-router-dom';
import { Routes } from './app/router';
import { Providers } from './app/providers';
export function App() {
    return (_jsx(Providers, { children: _jsx(BrowserRouter, { children: _jsx(Routes, {}) }) }));
}
