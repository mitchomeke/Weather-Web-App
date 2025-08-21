import "./Page.css";
import search from "./assets/search-icon-png-9-removebg-preview.png";
import {useState} from "react";
function Page(){
    const API_KEY = "NJS555GB84SKF85FHN9MFY5AC";
    const [weatherTab, setweatherTab] = useState(false);
    const [fade, setFade] = useState(false);
    const [refresh, showRefresh] = useState(false);
    const [details, setDetails] = useState(null);
    const searchWeather = (event) => {
        if (event.key === "Enter"){
            setWeather();
        }
    }
    const refreshInfo = () => {
        setWeather();
    }
    const setWeather = async () => {
        const input = document.getElementById("search-input").value;

        if (weatherTab) {
            setFade(false);
            await new Promise((resolve) => setTimeout(resolve, 300));
        }

        try {
            const response = await fetch(
                `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${input}/last7days?unitGroup=metric&key=${API_KEY}`
            );
            const data = await response.json();
            setDetails(data);

            setweatherTab(true); // keep tab in DOM
            setTimeout(() => setFade(true), 50); // trigger fade-in
            showRefresh(true);
        } catch (err) {
            console.error("Error fetching weather:", err);
        }
    };


    return(
        <div>
            <h1>WEATHER WEB APP</h1>
            <div className={'weather-stuff'}>
                <input
                    id={'search-input'}
                    placeholder={"please type a location"}
                    onKeyDown={searchWeather}/>
                {weatherTab && details && (
                    <div className={`weather-tab ${fade ? "fade-in" : "fade-out"}`} id={'weather-tab'}>
                        <span>{details.address}</span>
                        <span>{details.days[0].temp}</span>
                        <span>{details.days[0].conditions}</span>
                        <img
                        width={50}
                        height={50}
                        src={
                            details.days[0].conditions === "Sunny"
                            ? "/assets/9-90687_sunny-clipart-the-cliparts-3-clipartbarn-weather-symbols-for-sunny-removebg-preview.png"
                            : "/assets/470-4703257_black-and-white-overcast-cloud-cloudy-clipart-hd-removebg-preview.png"
                        }
                        alt={"weather icon"}/>
                        <span>{details.currentConditions.windspeed}</span>
                    </div>
                )}
                {refresh && (
                 <button className={`refresh ${fade ? "fade-in" : "fade-out"}`} id={"refresh"} onClick={refreshInfo}>Refresh</button>
                )
                }
        </div>
        </div>
    );
}

export default Page