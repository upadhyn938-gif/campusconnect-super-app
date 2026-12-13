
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


// EVENTS PAGE: Search and filter campus events.
const searchButton = document.getElementById("search-btn");
const searchInput = document.getElementById("event-search");
const eventMessage = document.getElementById("event-message");

if (searchButton && searchInput && eventMessage) {

    // Filter events by name, description, or category.
    function filterEvents() {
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

        // Display appropriate feedback for each search.
        if (keyword === "") {
            eventMessage.textContent =
                "Showing all campus events.";
        } else if (matches === 0) {
            eventMessage.textContent =
                "No matching events found. Try a different keyword.";
        } else {
            eventMessage.textContent =
                `${matches} matching event(s) found.`;
        }
    }

    // Search when the button is clicked.
    searchButton.addEventListener("click", filterEvents);

    // Allow users to search by pressing Enter.
    searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            filterEvents();
        }
    });

    // Restore all events when the search field is cleared.
    searchInput.addEventListener("input", () => {
        if (searchInput.value.trim() === "") {
            filterEvents();
        }
    });
}


// EVENTS PAGE: Additional information for sample events.
const eventDetails = {
    "Student Club Fair":
        "Discover student organizations, meet club representatives, and explore leadership opportunities.",

    "Career Development Workshop":
        "Practice interview techniques, improve your resume, and learn about career preparation.",

    "Campus Game Night":
        "Enjoy board games, group activities, and opportunities to meet other students."
};

// Display additional information about the selected event.
document.querySelectorAll(".event-details").forEach((button) => {
    button.addEventListener("click", () => {
        const eventName = button.dataset.event;
        const message = document.getElementById("event-message");

        if (message) {
            message.textContent =
                `${eventName}: ${eventDetails[eventName] || "Details are unavailable."}`;
        }
    });
});


// EVENTS PAGE: Public holiday API integration.
// Displays the next upcoming US public holiday.
const holidayInfo = document.getElementById("holiday-info");

if (holidayInfo) {
    async function loadHolidays() {
        holidayInfo.textContent = "Loading holiday information...";

        try {
            const response = await fetch(
                "https://date.nager.at/api/v3/NextPublicHolidays/US"
            );

            if (!response.ok) {
                throw new Error("Holiday request failed");
            }

            const holidays = await response.json();

            // Validate the API response.
            if (!Array.isArray(holidays)) {
                throw new Error("Invalid holiday data");
            }

            // Get today's local date.
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            // Exclude past holidays and sort by date.
            const upcomingHolidays = holidays
                .filter((holiday) =>
                    holiday.date &&
                    holiday.localName &&
                    new Date(holiday.date + "T00:00:00") >= today
                )
                .sort((a, b) => a.date.localeCompare(b.date));

            if (upcomingHolidays.length > 0) {
                const holiday = upcomingHolidays[0];

                // Format the date for easier reading.
                const formattedDate = new Date(
                    holiday.date + "T00:00:00"
                ).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                });

                holidayInfo.textContent =
                    `Next US public holiday: ${holiday.localName} - ${formattedDate}.`;
            } else {
                holidayInfo.textContent =
                    "No upcoming holiday information available.";
            }

        } catch (error) {
            holidayInfo.textContent =
                "Holiday information is temporarily unavailable. Please try again later.";

            console.error("Holiday API error:", error);
        }
    }

    loadHolidays();
}


// DINING PAGE: Sample menu information.
const diningMenus = {
    "Main Dining Hall":
        "Breakfast: Eggs, pancakes, oatmeal, and fresh fruit. " +
        "Lunch: Sandwiches, salads, pasta, and soup. " +
        "Dinner: Rice, grilled chicken, vegetables, and vegetarian options.",

    "Campus Cafe":
        "Drinks: Coffee, tea, smoothies, and juice. " +
        "Light meals: Sandwiches, wraps, and salads. " +
        "Snacks: Muffins, cookies, and fresh fruit."
};

// Display the selected sample menu.
document.querySelectorAll(".menu-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const location = button.dataset.menu;
        const message = document.getElementById("menu-message");

        if (message) {
            const menu = diningMenus[location];

            message.textContent = menu
                ? `${location} — Sample Menu: ${menu}`
                : "Menu information is currently unavailable.";
        }
    });
});