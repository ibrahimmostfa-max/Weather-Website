const apiKey = "184cf21594ea4722a6f142536251609"; 
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});

async function getWeather(city) {
  try {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`;
    const response = await fetch(url);
    const data = await response.json();

    weatherResult.innerHTML = "";


    function getTempColor(temp){
      if(temp >= 30){
         return "red";}
      else if(temp <=15){
         return "lightblue";}
        else{ 
          return "orange";}
    }
    
    
function getWeatherIcon(temp, rainChance) {
  if (rainChance >= 50) {
    return `<i class="fa-solid fa-cloud-showers-heavy" style="color: dodgerblue;"></i>`; 
  } else if (temp >= 30) {
    return `<i class="fa-solid fa-sun" style="color: gold;"></i>`; 
  } else if (temp <= 15) {
    return `<i class="fa-solid fa-snowflake" style="color: lightblue;"></i>`; 
  } else {
    return `<i class="fa-solid fa-cloud-sun" style="color: gray;"></i>`; 
  }
}
 
    function formatDate(dateStr) {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        weekday: "short", 
        month: "short",  
        day: "numeric", 
        year: "numeric",
      });
    }


   
    const today = data.forecast.forecastday[0].day;
     const todayDate = data.forecast.forecastday[0].date;
    const todayDiv = `
      <div class="day-box">
         <h3>${formatDate(todayDate)}</h3>
          ${getWeatherIcon(today.avgtemp_c, today.daily_chance_of_rain)}
         <p style="color:${getTempColor(today.avgtemp_c)};">Temp: ${today.avgtemp_c}°C</p>
        <p style="color: green;">Wind: ${today.maxwind_kph} km/h</p>
        <p style="color: blue;">Rain chance: ${today.daily_chance_of_rain}%</p>
      </div>
    `;
    weatherResult.innerHTML += todayDiv;

 
   for (let i = 1; i < 3; i++) {
      const day = data.forecast.forecastday[i].day;
      const date = data.forecast.forecastday[i].date;
      const dayDiv = `
        <div class="day-box">
          <h3>${formatDate(date)}</h3>
             ${getWeatherIcon(day.avgtemp_c, day.daily_chance_of_rain)}
          <p style="color:${getTempColor(day.avgtemp_c)};">Temp: ${day.avgtemp_c}°C</p>
          <p style="color: green;">Wind: ${day.maxwind_kph} km/h</p>
          <p style="color: blue;">Rain chance: ${day.daily_chance_of_rain}%</p>
        </div>
      `
      weatherResult.innerHTML += dayDiv;
    }
  } catch (error) {
    weatherResult.innerHTML = `<p>❌ Error fetching data. Please try again.</p>`;
  }
}
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("show");
});