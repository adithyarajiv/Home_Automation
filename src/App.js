import React, { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB0lX9NrmQIlRd8-8_jPAFB88OxJN-Qkmc",
  authDomain: "home-automation-329a7.firebaseapp.com",
  databaseURL: "https://home-automation-329a7-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "home-automation-329a7",
  storageBucket: "home-automation-329a7.appspot.com",
  messagingSenderId: "715336388254",
  appId: "1:715336388254:web:d29f0fc54845494afaf58f"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

function App() {
  const [led, setLed] = useState(false);
  const [fan, setFan] = useState(false);
  const [buzzer, setBuzzer] = useState(false);

  useEffect(() => {
    onValue(ref(database, "SmartHome/LED"), (snapshot) => {
      setLed(snapshot.val() === 1);
    });

    onValue(ref(database, "SmartHome/FAN"), (snapshot) => {
      setFan(snapshot.val() === 1);
    });

    onValue(ref(database, "SmartHome/BUZZER"), (snapshot) => {
      setBuzzer(snapshot.val() === 1);
    });
  }, []);

  const toggleDevice = (device, stateSetter, currentState) => {
    set(ref(database, `SmartHome/${device}`), currentState ? 0 : 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Smart Home Control Panel</h1>

      <div>
        <h2>Light</h2>
        <button onClick={() => toggleDevice("LED", setLed, led)}>
          {led ? "Turn OFF" : "Turn ON"}
        </button>
      </div>

      <div>
        <h2>Fan</h2>
        <button onClick={() => toggleDevice("FAN", setFan, fan)}>
          {fan ? "Turn OFF" : "Turn ON"}
        </button>
      </div>

      <div>
        <h2>Buzzer</h2>
        <button onClick={() => toggleDevice("BUZZER", setBuzzer, buzzer)}>
          {buzzer ? "Turn OFF" : "Turn ON"}
        </button>
      </div>
    </div>
  );
}

export default App;