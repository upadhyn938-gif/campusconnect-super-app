
/* CampusConnect - Interactive Features */

// HOME PAGE: Weather API using Open-Meteo.
// Coordinates represent Lynchburg, Virginia.
const weatherButton = document.getElementById("weather-btn");
const weatherInfo = document.getElementById("weather-info");

if (weatherButton && weatherInfo) {
    weatherButton.addEventListener("click", async () => {
        // Prevent repeated requests while loading.
        weatherButton.disabled = true;
        weatherButton.textContent = "Loading...";
        weatherInfo.textContent = "Loading weather...";

        try {
            const url =
                "https://api.open-meteo.com/v1/forecast" +
                "?latitude=37.4138&longitude=-79.1422" +
                "&current=temperature_2m,relative_humidity_2m,wind_speed_10m" +
                "&temperature_unit=fahrenheit&wind_speed_unit=mph";

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Weather request failed");
            }

            const data = await response.json();
            const current = data.current;

            // Validate the weather data before displaying it.
            if (
                !current ||
                !Number.isFinite(current.temperature_2m) ||
                !Number.isFinite(current.relative_humidity_2m) ||
                !Number.isFinite(current.wind_speed_10m)
            ) {
                throw new Error("Incomplete weather data");
            }

            weatherInfo.textContent =
                `Lynchburg Weather: ${current.temperature_2m}°F, ` +
                `Humidity: ${current.relative_humidity_2m}%, ` +
                `Wind: ${current.wind_speed_10m} mph`;

        } catch (error) {
            weatherInfo.textContent =
                "Unable to load weather. Please check your connection and try again.";
            console.error("Weather API error:", error);

        } finally {
            // Restore the button after success or failure.
            weatherButton.disabled = false;
            weatherButton.textContent = "Check Weather";
        }
    });
}

// EVENTS PAGE: Search through example event cards.
const searchButton = document.getElementById("search-btn");
const searchInput = document.getElementById("event-search");
const eventMessage = document.getElementById("event-message");

if (searchButton && searchInput && eventMessage) {
    searchButton.addEventListener("click", () => {
        const keyword = searchInput.value.trim().toLowerCase();
        const cards = document.querySelectorAll(".event-card");
        let matches = 0;

        cards.forEach((card) => {
            const eventText = card.textContent.toLowerCase();
            const isMatch = eventText.includes(keyword);

            card.style.display = isMatch ? "" : "none";

            if (isMatch) {
                matches++;
            }
        });

        eventMessage.textContent =
            matches === 0
                ? "No matching events found."
                : `${matches} event(s) found.`;
    });
}

// EVENTS PAGE: Show details when an event button is clicked.
document.querySelectorAll(".event-details").forEach((button) => {
    button.addEventListener("click", () => {
        const eventName = button.dataset.event;
        const message = document.getElementById("event-message");

        if (message) {
            message.textContent =
                `${eventName}: More event details will be added soon.`;
        }
    });
});

// EVENTS PAGE: Public holiday API integration.
// This is general US holiday data, not a campus event calendar.
const holidayInfo = document.getElementById("holiday-info");

if (holidayInfo) {
    async function loadHolidays() {
        try {
            const year = new Date().getFullYear();
            const response = await fetch(
                "https://date.nager.at/api/v3/NextPublicHolidays/US"
            );

            if (!response.ok) {
                throw new Error("Holiday request failed");
            }

            const holidays = await response.json();

            if (holidays.length > 0) {
                const holiday = holidays[0];
                holidayInfo.textContent =
                    `Next US public holiday: ${holiday.localName} ` +
                    `(${holiday.date}).`;
            } else {
                holidayInfo.textContent =
                    "No upcoming holiday information available.";
            }
        } catch (error) {
            holidayInfo.textContent =
                "Holiday information is temporarily unavailable.";
            console.error("Holiday API error:", error);
        }
    }

    loadHolidays();
}

// DINING PAGE: Show sample menu information.
document.querySelectorAll(".menu-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const location = button.dataset.menu;
        const message = document.getElementById("menu-message");

        if (message) {
            message.textContent =
                `${location}: Sample menu information will be added soon.`;
        }
    });
});
