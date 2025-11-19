// // src/index.tsx
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import { Provider } from 'react-redux';
// import { PersistGate } from 'redux-persist/integration/react';
// import App from './App';
// import { store, persistor } from './config/store';
// import './styles/index.css'; // Global styles

// const root = ReactDOM.createRoot(
//   document.getElementById('root') as HTMLElement
// );
// root.render(
//   <React.StrictMode>
//     <Provider store={store}>
//       <PersistGate loading={null} persistor={persistor}>
//         <App />
//       </PersistGate>
//     </Provider>
//   </React.StrictMode>
// );


// src/index.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import App from './App';
import { store, persistor } from './config/store';
import './styles/index.css';

// React Toastify imports
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Toastify की CSS स्टाइलशीट

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <App />
        {/* ToastContainer को यहां जोड़ें */}
        <ToastContainer
          position="bottom-right" // टोस्ट कहाँ दिखाई देंगे
          autoClose={3000}      // कितनी देर बाद टोस्ट अपने आप बंद हो जाएगा (ms)
          hideProgressBar={false} // प्रोग्रेस बार दिखाएँ या नहीं
          newestOnTop={false}     // नए टोस्ट सबसे ऊपर दिखें या नहीं
          closeOnClick          // क्लिक करने पर टोस्ट बंद हो जाए
          rtl={false}           // राइट-टू-लेफ्ट मोड
          pauseOnFocusLoss      // यदि विंडो फोकस खो दे तो टोस्ट को पॉज़ करें
          draggable             // टोस्ट को ड्रैग करने योग्य बनाएँ
          pauseOnHover          // होवर करने पर टोस्ट को पॉज़ करें
        />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
