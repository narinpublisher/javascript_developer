const API_KEY = '2e8ce7edd37d6723cbc2b408ca753def';

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// === Element References ===
const cityInput = document.querySelector('#city-input');
const searchBtn = document.querySelector('#search-btn');
const spinner = document.querySelector('#spinner');
const errorMsg = document.querySelector('#error-msg');
const weatherCard = document.querySelector('#weather-card');

const cityNameEl = document.querySelector('#city-name');
const countryEl = document.querySelector('#country-name');
const tempEl = document.querySelector('#temp-value');
const iconEl = document.querySelector('#weather-icon');
const descEl = document.querySelector('#description');
const humidityEl = document.querySelector('#humidity');
const windEl = document.querySelector('#wind');
const feelsEl = document.querySelector('#feels-like');
const visEl = document.querySelector('#visibility');

// === Event Listeners ===
searchBtn.addEventListener('click', handleSearch);

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    handleSearch();
  }
});

// === Search Handler ===
function handleSearch() {
  const city = cityInput.value.trim();

  if (!city) return;

  loadWeather(city);
}

// === Main Fetch Function ===
async function loadWeather(city) {
  showSpinner();

  try {
    const url =
      `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=imperial`;

    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found. Check the spelling and try again.');
      }

      throw new Error(`Unexpected error: ${response.status}`);
    }

    const data = await response.json();

    displayWeather(data);

  } catch (error) {
    showError(error.message);
  }
}

// === Display Weather ===
function displayWeather(data) {
  const {
    name,
    sys: { country },
    main: { temp, feels_like, humidity },
    weather: [{ description, icon }],
    wind: { speed },
    visibility
  } = data;

  cityNameEl.textContent = name;
  countryEl.textContent = country;

  tempEl.textContent = `${Math.round(temp)}°F`;

  iconEl.src =
    `https://openweathermap.org/img/wn/${icon}@2x.png`;

  iconEl.alt = description;

  descEl.textContent = description;

  humidityEl.textContent = `${humidity}%`;

  windEl.textContent = `${speed} mph`;

  feelsEl.textContent =
    `${Math.round(feels_like)}°F`;

  visEl.textContent =
    `${(visibility / 1609).toFixed(1)} mi`;

  setBackground(description);

  showCard();
}

// === UI State Helpers ===
function showSpinner() {
  spinner.classList.remove('hidden');

  weatherCard.classList.add('hidden');

  errorMsg.classList.add('hidden');
}

function showCard() {
  spinner.classList.add('hidden');

  weatherCard.classList.remove('hidden');

  errorMsg.classList.add('hidden');
}

function showError(message) {
  spinner.classList.add('hidden');

  weatherCard.classList.add('hidden');

  errorMsg.textContent = message;

  errorMsg.classList.remove('hidden');
}

// === Dynamic Background ===
function setBackground(description) {
  const desc = description.toLowerCase();

  let gradient;

  if (desc.includes('clear')) {
    gradient =
      'linear-gradient(135deg, #1a6bbf, #87ceeb)';

  } else if (
    desc.includes('cloud') ||
    desc.includes('overcast')
  ) {
    gradient =
      'linear-gradient(135deg, #5f6d7e, #b0bec5)';

  } else if (
    desc.includes('rain') ||
    desc.includes('drizzle')
  ) {
    gradient =
      'linear-gradient(135deg, #2c3e50, #4d6a8a)';

  } else if (desc.includes('snow')) {
    gradient =
      'linear-gradient(135deg, #c9d6e3, #f0f4f8)';

  } else {
    gradient =
      'linear-gradient(135deg, #1f3864, #2e75b6)';
  }

  document.body.style.background = gradient;
}