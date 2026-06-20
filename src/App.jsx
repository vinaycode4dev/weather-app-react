import { useState } from 'react'

import './index.css'

function App() {

  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  async function handleSubmit(e) {
    e.preventDefault();
    const apiKey = "cf180509ed27481bac642211262006";
    try {
      setLoading(true);
      setError("");
      setWeatherData(null);

      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`
      );

      const data = await response.json();

      if (data.error) {
        setError(data.error.message);
        return;
      }

      setWeatherData(data);
      setCity("");
    } catch (error) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='container'>
    
      <div className='app'>
        <h1>WEATHER APP</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder='Enter City Name' />
          {/* <p>{city}</p> */}
          <button type='submit'>Search</button>
        </form>

        {loading && <p>Loading...</p>}

        {error && <p>{error}</p>}

        <section>
          {weatherData && (
            <>
              <h2>{weatherData.location.name}</h2>
              <img
                src={weatherData.current.condition.icon}
                alt={weatherData.current.condition.text}
              />
              <p>Temperature: {weatherData.current.temp_c}°C</p>

              <p>Humidity: {weatherData.current.humidity}%</p>

              <p>Wind Speed: {weatherData.current.wind_kph} km/h</p>

              <p>Condition: {weatherData.current.condition.text}</p>
            </>
          )}
        </section>
      </div>
    </div>
  )
}

export default App
