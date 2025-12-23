import React from 'react';
import AppContext from './context/AppContext';
import Component2 from './components/Component2';

function App() {
  // Defining values only once as per requirements
  const values = {
    a: "Apple",
    b: "Ball",
    c: "Cat",
    d: "Dog",
    e: "Elephant",
    f: "Fish"
  };

  return (
    <AppContext.Provider value={values}>
      <div style={{ border: '2px solid black', padding: '10px' }}>
        <h1>Component 1 (Provider)</h1>
        <Component2 />
      </div>
    </AppContext.Provider>
  );
}

export default App;