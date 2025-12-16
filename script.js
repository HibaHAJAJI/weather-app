// http://api.weatherapi.com/v1/current.json?key=7ed3816ff5ff44c48be102542251112&q=BENI MELLAL&aqi=no
//https://api.openweathermap.org/data/2.5/weather?q=${nome}&appid=dece49a90518fc9a5f8cb259552cffc2 // url2
//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid=dece49a90518fc9a5f8cb259552cffc2

const apiKey="dece49a90518fc9a5f8cb259552cffc2"

const cityInput = document.querySelector('.input-city');
const searchBtn = document.querySelector('.search-btn');
const city =document.querySelector('.city');
const date= document.querySelector('.date');
const temp = document.querySelector('.temp');
const temp1 = document.querySelector('.temp1');
const weatherIcon = document.querySelector('.weather-icon');
const modeBtn = document.querySelector('.mode-btn');
const weather=document.querySelector('date');


//weatherIcon.src= "amcharts_weather_icons_1.0.0/animated/cloudy.svg"

searchBtn.addEventListener('click', ()=>{
   fetchResult(cityInput.value)
       fetchForecast(cityInput.value);

})

modeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        modeBtn.textContent = "Light Mode";
    } else {
        modeBtn.textContent = "Dark Mode";
    }
});


const fetchResult = async(Ville) =>{
    try{
   const url = `https://api.openweathermap.org/data/2.5/weather?q=${Ville}&appid=${apiKey}&units=metric&lang=fr`;
   const res = await fetch(url)
   const data = await res.json()
   city.textContent = data.name
   //date.innerHTML=data.location.localtime
    temp.textContent= Math.round(data.main.temp) +'°C';
     temp1.textContent=data.weather[0].main;
     updateIcon(data.weather[0].main);
 
   console.log(data)
    }catch(err){
    console.log("Ville introuvable !")
    }
}

function updateIcon(weather) {
switch (weather) {
    case "Clear":
        weatherIcon.src = "amcharts_weather_icons_1.0.0/animated/day.svg";
        break;
    case "Clouds":
        weatherIcon.src = "amcharts_weather_icons_1.0.0/animated/cloudy.svg";
        break;

    case "Rain":
        weatherIcon.src = "amcharts_weather_icons_1.0.0/animated/rainy-6.svg";
        break;

    case "Drizzle":
        weatherIcon.src = "amcharts_weather_icons_1.0.0/animated/rainy-2.svg";
        break;

    case "Thunderstorm":
        weatherIcon.src = "amcharts_weather_icons_1.0.0/animated/thunder.svg";
        break;

    case "Snow":
        weatherIcon.src = "amcharts_weather_icons_1.0.0/animated/snowy-6.svg";
        break;

    default:
        weatherIcon.src = "amcharts_weather_icons_1.0.0/animated/cloudy-day-2.svg";
        break;
}

}  



// ----------------- PRÉVISION 5 JOURS ---------------------
async function fetchForecast(cityName) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=metric&lang=fr`;
    const res = await fetch(url);
    const data = await res.json();

    const cards = document.querySelectorAll('.carte .date');

    // On prend une prévision par jour (12:00)
    const daily = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    daily.forEach((day, i) => {
        if (!cards[i]) return;

        const date = new Date(day.dt * 1000);
        const options = { day: "numeric", month: "short" };

        cards[i].querySelector("p").textContent = date.toLocaleDateString("fr-FR", options);
        const icon = day.weather[0].main;

        // choisir icone simplifiée
        if (icon === "Clear") cards[i].querySelector("img").src = "image/2698213.png";
        else if (icon === "Clouds") cards[i].querySelector("img").src = "image/1163661.png";
        else if (icon === "Rain") cards[i].querySelector("img").src = "image/4724094.png";
        else cards[i].querySelector("img").src = "image/4814268.png";
    });
}
