const LAT = 47.9554;
const LON = 21.7169;

function getTodayDate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatTime(isoString) {
  if (!isoString) return '-';
  return isoString.split('T')[1].slice(0, 5);
}

async function loadWeather() {
  const today = getTodayDate();
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&daily=temperature_2m_max,sunrise,sunset&timezone=Europe%2FBudapest&start_date=${today}&end_date=${today}`;

  try {
    const resp = await fetch(url);
    const data = await resp.json();
    document.getElementById('datum').textContent = today;
    document.getElementById('napkelte').textContent = formatTime(data.daily.sunrise[0]);
    document.getElementById('napnyugta').textContent = formatTime(data.daily.sunset[0]);
    document.getElementById('maxhom').textContent = data.daily.temperature_2m_max[0] + ' °C';
  } catch (err) {
    document.getElementById('hiba').textContent = 'Hiba: ' + err.message;
  }
}

loadWeather();