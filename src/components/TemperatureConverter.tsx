import { useState } from 'react';

function TemperatureConverter() {
  const [fahrenheit, setFahrenheit] = useState('');
  const [celsius, setCelsius] = useState('');
  const handleFahrenheit = () => {
    const fahrenheitValue = Number(fahrenheit);
    const celsiusValue = (fahrenheitValue - 32) * 5 / 9;
    setCelsius(celsiusValue.toFixed(2));
  }
  const handleCelsius = () => {
    const celsiusValue = Number(celsius);
    const fahrenheitValue = (celsiusValue * 9 / 5) + 32;
    setFahrenheit(fahrenheitValue.toFixed(2));
  }
  return (
    <div>
      <h1>Temperature Converter</h1>
      <p>This component will allow you to convert temperatures between Celsius and Fahrenheit.</p>
      <label>Fahrenheit </label><input type="number" id="fahrenheit" value={fahrenheit} onChange={(e) => setFahrenheit(e.target.value)} />
      <label>Celsius </label><input type="number" id="celsius" value={celsius} onChange={(e) => setCelsius(e.target.value)} />
      <button id="convertFtoC" onClick={handleFahrenheit}>Convert F to C</button>
      <button id="convertCtoF" onClick={handleCelsius}>Convert C to F</button>
    </div>
  )
}

export default TemperatureConverter;