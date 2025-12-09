/*
Weather Info
Gets info about the Weather for a given poastal code and prints it into the console.

Command to activate:
node ./filepath/weather-info.js 8046 (or another poastal code)
*/

const plz = process.argv[2]; // Gets PLZ from user command

const apiUrl = `https://app-prod-ws.meteoswiss-app.ch/v1/plzDetail?plz=${plz}00`; // URL for API, adds PLZ

async function getWeather() {
  try {
    const response = await fetch(apiUrl); // Gets the API URL
    if (response.status !== 200) {
      console.error("Error:", response.status); // HTTP Error
    } else {
      console.info("Connection succeeded. Status Code:", response.status); // Connection confirmation
      const data = await response.json(); // Waiting for API

      const currentTimeMs = data.currentWeather.time; // Gets the time from the API
      const currentDate = new Date(currentTimeMs); // convert milliseconds to Date object

      const today = data.forecast[0]; // Filters the data from the API
      const temp = data.currentWeather.temperature; // Temperature
      const tempMax = today.temperatureMax; // Maximum Temperature
      const tempMin = today.temperatureMin; // Minimum Temperature
      const prec = today.precipitation; // Precipitation

      // Prints relevant Data to console
      console.log("Time:", currentDate.toLocaleString());
      console.log(`PLZ: ${plz}`);
      console.log(`Temperature: ${temp}°C`);
      console.log(`Maximum Temperature today: ${tempMax}°C`);
      console.log(`Minimum Temperature today: ${tempMin}°C`);
      console.log(`Precipitation: ${prec}`);
    }
  } catch (error) {
    console.error("Network Error:", error); // Network Error
  }
}

getWeather(); // Triggers function
