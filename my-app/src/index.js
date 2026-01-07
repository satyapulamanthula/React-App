import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.css';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//     <h2>This is my first react app</h2>
//   </React.StrictMode>
// );
const header = <h1>This is my React Application.(satya)</h1>

const data = ReactDOM.createRoot(document.getElementById('root'));
data.render(<App />
  //header
  // <React.StrictMode>

  // </React.StrictMode>
  
);
////for normal javascript
// let div = document.getElementById('root');
// div.append(App());

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
