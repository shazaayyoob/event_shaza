import React from 'react';
import header from './components/header';
import footer from './components/footer';
import eventDetails from './components/eventDetails';
import Schedule from './components/schedule';

function App() {
  return (
    <div className="App">
      <header />
      <main>
        <eventDetails />
        <Schedule />
      </main>
      <footer />
    </div>
  );
}

export default App;
