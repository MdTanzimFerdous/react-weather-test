function HomePage() {
  const { data: weather, isLoading: weatherLoading, error: weatherError } = useWeather("Sylhet");
  const { data: forecast, isLoading: forecastLoading, error: forecastError } = useForecast("Sylhet");

  if (weatherLoading || forecastLoading) return <Loader />;
  if (weatherError) return <p>Error: {weatherError.message}</p>;
  if (forecastError) return <p>Error: {forecastError.message}</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Weather in {weather.name}</h1>
      <p>🌡 Temperature: {weather.main.temp}°C</p>
      <p>🤔 Feels like: {weather.main.feels_like}°C</p>
      <p>🌤 Condition: {weather.weather[0].description}</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>💨 Wind: {weather.wind.speed} m/s</p>

      <h2>Forecast</h2>
      {forecast.list.map((item, index) => (
        <div key={index}>
          <p>{item.dt_txt}</p>
          <p>Temp: {item.main.temp}°C</p>
          <p>Condition: {item.weather[0].description}</p>
        </div>
      ))}
    </div>
  );
}
