import { useState, useEffect } from 'react';


export function useWeatherInfo(city) {
    const [sunrise,setSunrise] = useState("");
    const [sunset,setSunset] = useState("");
    const [temperature, setTemperature] = useState(0);
    const [weather, setWeather] = useState("");
    const [region, setRegion] = useState("");
    const [country, setCountry] = useState("");
    const [wind, setWind] = useState(0);
    const [humidity, setHumidity] = useState(0);
    const [pressure, setPressure] = useState(0);
    const [condition, setCondition] = useState("");
    const [icon,setIcon] = useState("");
    const [error,setError] = useState(false);

    useEffect(() => {
        const weatherInfo = async () => {
            if (!city) return;
            try{
                async function r1() {
                    const response1 = await fetch(`https://api.weatherapi.com/v1/current.json?key=0ca2d94a20724e72a0961442251906&q=${city}`);
                    const data1 = await response1.json();
                    if (data1.error) throw new Error(data1.error.message);
                    setRegion(data1["location"].region);
                    setCountry(data1["location"].country);
                    setTemperature(data1["current"].temp_c);
                    setCondition(data1["current"].condition.text);
                    setWind(data1["current"].wind_mph);
                    setHumidity(data1["current"].humidity);
                    setPressure(data1["current"].pressure_mb);
                }

                async function r2() {
                const response2 = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=a83a763c63f62550a183e16211c9ed6d&units=metric`);
                const data2 = await response2.json();
                if (data2.cod !== 200) throw new Error(data2.message);
                setWeather(data2["weather"][0].description);
                setSunrise((data2["sys"].sunrise));
                setSunset((data2["sys"].sunset));
                let i = (data2["weather"][0].icon);
                setIcon(`https://openweathermap.org/img/wn/${i}@2x.png`);
                }
                r1();
                r2();
                setError(false);
                }
                catch(error){
                console.error("Error fetching weather data:",error);
                setError(true);
                };
        }
        weatherInfo();
    }, [city]);
    return {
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
    };
}


