import React, { useState,useEffect } from 'react';
import axios from "axios";

import './App.css';

const App = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [bgImage, setBgImage] = useState(null);

  const apiKey = "73f7f5aaa0f8f67630f52af1472e5973";

  const getWeather = async () => {
    if (city === '') return;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=tr`;
    

    try {
      const response = await fetch(url);
      const data = await response.json();
      setWeather(data);
    } catch (error) {
      console.error("Hava durumu alınamadı", error);
    }
  };

  const getBackgroundColor = (temp) => {
  if (temp <= 10) return "#4A90E2";       // soğuk
  else if (temp <= 20) return "#50C9C3";   // ılıman
  else return "#fbc531";                   // sıcak
};

const backgroundColor = weather && weather.main ? getBackgroundColor(weather.main.temp) : "#a1c4fd";
// Unsplash API'den görsel almak için gerekli fonksiyon
// Not: Unsplash API anahtarınızı almayı unutmayın
// Unsplash API anahtarınızı almak için https://unsplash.com/developers adresine gidin  
// Unsplash API anahtarınızı buraya girin

const UNSPLASH_ACCESS_KEY = "pcwbes2NNqCsXUxRzqhAZRivbpfK0JEO17EIntCwe3w";

const getUnsplashImage = async (query) => {
  try {
    const res = await axios.get(
      `https://api.unsplash.com/photos/random?query=${query}&client_id=${UNSPLASH_ACCESS_KEY}&orientation=landscape`
    );
    return res.data.urls.full;
  } catch (error) {
    console.error("Unsplash görseli alınamadı:", error);
    return null;
  }
};


useEffect(() => {
  if (weather && weather.name) {
    getUnsplashImage(weather.name).then((url) => {
      if (url) {
        setBgImage(url);
        document.body.style.backgroundImage = `url(${url})`;
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";   
      }
    });
  }
}, [weather]);

  return (
    <div className="app" style={{
  backgroundColor, bgImage

   
   
  }} 
  >

      <h1>Hava Durumu</h1>
      <input
        type="text"
        placeholder="Şehir giriniz"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Sorgula</button>

      {weather && weather.main && (
        <div className="result">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p>{weather.weather[0].description}</p>
          <h3>{Math.round(weather.main.temp)}°C</h3>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
            className="weather-icon"
          />
          <p>Nem: {weather.main.humidity}%</p>
          <p>Rüzgar: {Math.round(weather.wind.speed)} m/s</p>
          <p>Gündoğumu: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</p>
          <p>Günbatımı: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</p>
          
        </div>
      )}
    </div>
  );
};

export default App;

