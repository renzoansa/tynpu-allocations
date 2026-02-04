import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import MainApp from './components/MainApp';
import './global.css';

export default function App() {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
}
