import { useState } from 'react';
import './App.css';
import { CityCanvas, type WeatherKind } from './renderer/CityCanvas';

function App() {
  const [hour, setHour] = useState(12);
  const [weather, setWeather] = useState<WeatherKind>('sunny');
  const [solarOutputKWh, setSolarOutputKWh] = useState(6);

  return (
    <div className="solacity-shell">
      <header>
        <h1>SolaCity</h1>
        <p>Abeokuta New District &mdash; Phase 2 city renderer preview</p>
      </header>

      <div className="city-stage">
        <CityCanvas hour={hour} weather={weather} solarOutputKWh={solarOutputKWh} />
      </div>

      <div className="controls">
        <label>
          Hour: <strong>{hour}:00</strong>
          <input
            type="range"
            min={0}
            max={23}
            value={hour}
            onChange={(e) => setHour(Number(e.target.value))}
          />
        </label>
        <label>
          Solar output: <strong>{solarOutputKWh.toFixed(1)} kWh</strong>
          <input
            type="range"
            min={0}
            max={10}
            step={0.5}
            value={solarOutputKWh}
            onChange={(e) => setSolarOutputKWh(Number(e.target.value))}
          />
        </label>
        <label>
          Weather:
          <select value={weather} onChange={(e) => setWeather(e.target.value as WeatherKind)}>
            <option value="sunny">Sunny</option>
            <option value="partlyCloudy">Partly cloudy</option>
            <option value="overcast">Overcast</option>
          </select>
        </label>
      </div>
    </div>
  );
}

export default App;
