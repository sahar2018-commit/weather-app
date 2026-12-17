const currentWeather = {
  temp: "۲°",
  description: "باران ملایم",
  min: "۱۷°",
  max: "۲۱°"
};

function renderCurrent(weather) {
  const tempEl = document.querySelector("#temp");
  const descEl = document.querySelector("#desc");
  const minEl  = document.querySelector("#min");
  const maxEl  = document.querySelector("#max");

  tempEl.textContent = weather.temp;
  descEl.textContent = weather.description;
  minEl.textContent  = weather.min;
  maxEl.textContent  = weather.max;
}

renderCurrent(currentWeather);