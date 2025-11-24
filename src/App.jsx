import { useState } from 'react'
import {useWeatherInfo} from './Hooks/useWeatherInfo.js';
import './App.css'

function App() {
  const [city , setCity] = useState("");
  const [finalCity , setFinalCity] = useState("");
  const{
        sunrise,
        sunset,
        temperature,
        weather,
        region,
        country,
        wind,
        humidity,
        pressure,
        condition,
        icon,
        error
  } = useWeatherInfo(finalCity);

  async function getInfo(){
      setFinalCity(city);
  }

  const formatTime = (unix) => {
    return unix ? new Date(unix * 1000).toLocaleTimeString() : '';
  };

  return (
    <>
      <div
        className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat "
        style={{
            backgroundImage: `url(https://images.pexels.com/photos/416920/pexels-photo-416920.jpeg)`,
        }}
    >
      <div className='h-120 w-3xl backdrop-blur-sm rounded-3xl px-7 py-7 bg-white/20'>
        <h1 className="text-black text-8sm font-bold text-center underline">Weather Info</h1>
        <div className='text-center'>
          <input 
          type = "text" 
          placeholder='Enter City'
          value={city}
          onChange={(e) => {setCity(e.target.value)}}
          className="w-3xs h-9 rounded-3xl mx-4 px-3 bg-white bg-blend-saturation my-5 border-3 border-blue-700">
          </input>
          <button
          className="rounded-2xl bg-blue-300 px-3 h-9  hover:bg-blue-600 "
          onClick={getInfo}>
            Submit
          </button>
        </div>
        <div className='text-center w-50% mx-70'>
          <div className='h-20 w-40'
            style = {{backgroundImage: `url(${icon})`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat'}}>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-y-40 text-black font-bold text-sm my-2 py-5">
          <div>
            <p className='mb-4'>Sunrise: {formatTime(sunrise) || '--'}</p>
            <p className='mb-4'>Weather: {weather || '--'}</p>
            <p className='mb-4'>Region: {region || '--'}</p>
            <p className='mb-4'>Humidity: {humidity ? `${humidity}%` : '--'}</p>
            <p>Pressure: {pressure ? `${pressure} mb` : '--'}</p>
          </div>
          <div>
            <p className='mb-4'>Sunset: {formatTime(sunset) || '--'}</p>
            <p className='mb-4'>Temperature: {temperature ? `${temperature}°C` : '--'}</p>
            <p className='mb-4'>Country: {country || '--'}</p>
            <p className='mb-4' >Wind Speed: {wind ? `${wind} mph` : '--'}</p>
            <p className='mb-4'>Condition: {condition || '--'}</p>
          </div>
        </div>
        {error && (
        <p style={{ color: 'red' }} className='align-middle text-center mb-6 text-2xl'>
          Error fetching the weather data. Please check your input.
        </p>
          )}
      </div>
    </div>
    </>
  );
}

export default App
