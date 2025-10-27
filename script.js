// Main function to update the clock every second
function updateClock() {
  const now = new Date();

  // Format time for South Africa (UTC+2) with AM/PM
  const timeOptions = {
    timeZone: 'Africa/Johannesburg',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: true
  };
  const timeString = now.toLocaleTimeString('en-ZA', timeOptions);
  document.getElementById('mainClock').textContent = timeString;

  // Extract hour only (e.g., "5 PM") for hour label
  const hourOnly = now.toLocaleTimeString('en-ZA', {
    timeZone: 'Africa/Johannesburg',
    hour: 'numeric',
    hour12: true
  });
  document.getElementById('hourBox').textContent = hourOnly;

  // Format date as "2 FEB"
  const day = String(now.getDate()).padStart(2, '0');
  const month = now.toLocaleString('en-ZA', { month: 'short' }).toUpperCase();
  document.getElementById('dateBox').textContent = `${day} ${month}`;

  // Display current year
  const year = now.getFullYear();
  document.getElementById('yearBox').textContent = year;

  // Display day of the week (e.g., "WED")
  const weekday = now.toLocaleString('en-ZA', { weekday: 'short' }).toUpperCase();
  document.getElementById('dayBox').textContent = weekday;

  // Static humidity and temperature values (can be replaced with live API later)
  document.getElementById('humidityBox').textContent = 'HUM 31%';
  document.getElementById('tempBox').textContent = 'TEMP 21°C';
}

// Call updateClock every second to keep time live
setInterval(updateClock, 1000);

// Initial call to display time immediately on load
updateClock();
