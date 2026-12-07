document.addEventListener("DOMContentLoaded",function() {
  getLocation();
    const x = document.getElementsByClassName("location");

async function getLocation() {
    
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(getWeather, error);
  } else {
    document.getElementById("status").innerHTML = "Geolocation is not supported by this browser.";
  }
}
});

async function getWeather(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    console.log(`The lat is ${latitude} and the long is ${longitude}`)
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,weather_code&temperature_unit=fahrenheit&timezone=auto&forecast_days=7`;

    document.querySelector(".location").innerHTML= "Your Location:"+ latitude.toFixed(2) + ", "+ longitude.toFixed(2);


    const response = await fetch(url)
    try {
       if(!response.ok){
            error("Weather Data is Not Available Yet");
        }
        const json= await response.json();
        console.log("API: ",json)
        generateCard(json.daily,json.daily_units);
    } catch (error) {
        console.error(error);
    }
    
}
function generateCard(daily,daily_units) {

 
  document.getElementById("weatherCodeNow").innerHTML = generateEmoji(
    daily.weather_code,
  );
  document.getElementById("locationName").innerHTML = "";
  
  
  for (let y = 0; y < 7; y++) {
    document.getElementById("highLow").innerHTML +=
      `<div class="card">
        <h3>${daily.time[y]}</h3>

                <span class="weather-emoji">
                    ${generateEmoji(daily.weather_code[y])}
                </span>

                <p><strong>High:</strong> ${daily.temperature_2m_max[y]}°F</p>

                <p><strong>Low:</strong> ${daily.temperature_2m_min[y]}°F</p>

                <p><strong>Sunrise:</strong> ${daily.sunrise[y].split("T")[1]}</p>

                <p><strong>Sunset:</strong> ${daily.sunset[y].split("T")[1]}</p>
      </div>`

  }
}
function generateEmoji(weatherCode) {
  
  switch (weatherCode) {
    case 0:
      return "☀️"; 
    case 1:
    case 2:
    case 3:
      return "🌤️"; 
    case 45:
    case 48:
      return "🌫️"; 
    case 51:
    case 53:
    case 55:
      return "🌦️"; 
    case 57:
      return "🌧️"; 
    case 61:
    case 63:
    case 65:
      return "🌧️"; 
    case 66:
    case 67:
      return "🌨️"; 
    case 71:
    case 73:
    case 75:
      return "❄️"; 
    case 77:
      return "🌨️"; 
    case 80:
    case 81:
    case 82:
      return "⛈️"; 
    case 85:
    case 86:
      return "🌨️"; 
    case 95:
      return "⛈️"; 
    case 96:
    case 99:
      return "🌩️"; 
    default:
      return "🌡️"; 
  }
}

async function error() {
  alert("Sorry, no position available.");
}
//




    

