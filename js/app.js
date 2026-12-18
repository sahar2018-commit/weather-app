const cities = {
  tehran: {
    name: "تهران، تهران",
    current: {
      temp: "۱۴°",
      description: "باران ملایم",
      min: "۱۷°",
      max: "۲۱°"
    },
    forecast: [
      { day: "چهارشنبه", icon: "rain", min: "۱۱°", max: "۱۸°" },
      { day: "پنجشنبه", icon: "cloud", min: "۱۰°", max: "۱۵°" },
      { day: "جمعه", icon: "rain", min: "۷°", max: "۱۲°" },
      { day: "شنبه", icon: "cloud", min: "۵°", max: "۹°" },
      { day: "یکشنبه", icon: "sun-cloud", min: "۱۱°", max: "۱۴°" },
      { day: "دوشنبه", icon: "sun-cloud", min: "۱۷°", max: "۲۴°" }
    ]
  },
  shiraz: {
    name: "شیراز، فارس",
    current: {
      temp: "۲۵°",
      description: "آفتابی",
      min: "۱۵°",
      max: "۲۸°"
    },
    forecast: [
      { day: "چهارشنبه", icon: "sun", min: "۱۴°", max: "۲۶°" },
      { day: "پنجشنبه", icon: "sun", min: "۱۳°", max: "۲۵°" },
      { day: "جمعه", icon: "sun-cloud", min: "۱۲°", max: "۲۴°" },
      { day: "شنبه", icon: "sun", min: "۱۵°", max: "۲۷°" },
      { day: "یکشنبه", icon: "sun", min: "۱۶°", max: "۲۸°" },
      { day: "دوشنبه", icon: "sun-cloud", min: "۱۴°", max: "۲۵°" }
    ]
  }
};

function renderCurrent(weather) {
  document.querySelector("#temp").textContent = weather.temp;
  document.querySelector("#desc").textContent = weather.description;
  document.querySelector("#min").textContent  = weather.min;
  document.querySelector("#max").textContent  = weather.max;
}

renderCurrent(cities.tehran.current);