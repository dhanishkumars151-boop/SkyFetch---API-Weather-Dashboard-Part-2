const apiKey = "YOUR_API_KEY";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");


// Loading Function
function showLoading(){
  weatherResult.innerHTML = `
  <div class="spinner"></div>
  <p>Loading weather data...</p>
  `;
}

// Error Function
function showError(message){
  weatherResult.innerHTML = `
  <p class="error">${message}</p>
  `;
}

// Display Weather
function displayWeather(data){

  const city = data.name;
  const temp = data.main.temp;
  const desc = data.weather[0].description;
  const humidity = data.main.humidity;

  weatherResult.innerHTML = `
  <div class="weather-card">
      <h2>${city}</h2>
      <p><strong>Temperature:</strong> ${temp} °C</p>
      <p><strong>Weather:</strong> ${desc}</p>
      <p><strong>Humidity:</strong> ${humidity}%</p>
  </div>
  `;
}


// Fetch Weather
async function getWeather(city){

  try{

    showLoading();

    searchBtn.disabled = true;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await axios.get(url);

    displayWeather(response.data);

  }
  catch(error){

    showError("City not found. Please try again.");

  }
  finally{

    searchBtn.disabled = false;

  }

}


// Button Click Event
searchBtn.addEventListener("click", ()=>{

  const city = cityInput.value.trim();

  if(city === ""){
    showError("Please enter a city name.");
    return;
  }

  getWeather(city);

  cityInput.value = "";

});


// Enter Key Support
cityInput.addEventListener("keypress",(event)=>{

  if(event.key === "Enter"){
    searchBtn.click();
  }

});