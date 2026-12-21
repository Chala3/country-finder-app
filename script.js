
const form = document.getElementById("country-form");
const input = document.getElementById("country-code");

const message = document.getElementById("message");
const result = document.getElementById("country-result");

const countryName = document.getElementById("country-name");
const countryFlag = document.getElementById("country-flag");
const capital = document.getElementById("capital");
const region = document.getElementById("region");
const population = document.getElementById("population");
const code = document.getElementById("code");

// Listen for form submission
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const countryCode = input.value.trim().toUpperCase();

    // Check the country code
    if (!/^[A-Z]{2}$/.test(countryCode)) {
        message.textContent = "Enter a valid 2-letter country code.";
        result.style.display = "none";
        return;
    }

    // Show loading message
    message.textContent = "Loading country information...";
    result.style.display = "none";

    try {

        // Fetch data from the API
        const response = await fetch(
            `https://countries.dev/alpha/${countryCode}`
        );

        // Check if the request was successful
        if (!response.ok) {
            throw new Error("Country not found!");
        }

        // Convert response into JSON
        const country = await response.json();

        // Display country information
        countryName.textContent = country.name;
        capital.textContent = country.capital || "Not available";
        region.textContent = country.region || "Not available";
        population.textContent =
            country.population?.toLocaleString() || "Not available";
        code.textContent = country.alpha2Code || countryCode;

        // Display the flag
        countryFlag.src = country.flags?.svg || "";
        countryFlag.alt = country.name + " flag";
        countryFlag.style.display = country.flags?.svg ? "inline-block" : "none";

        // Show the result
        result.style.display = "block";
        message.textContent = "";

    } catch (error) {

        // Display error message
        message.textContent = error.message;
        result.style.display = "none";

    }

});
