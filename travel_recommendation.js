// DOM Element Targets
const btnSearch = document.getElementById('btnSearch');
const btnClear = document.getElementById('btnClear');
const resultContainer = document.getElementById('resultContainer');
const resultsSection = document.getElementById('resultsSection');
const navSearchWrapper = document.getElementById('navSearchWrapper');

// Task 6 & 7: Dynamic Keyword Execution Logic
function searchCondition() {
    // Task 7: String manipulation to normalize casing variations safely
    const input = document.getElementById('destinationInput').value.toLowerCase().trim();
    
    // Clear display grids cleanly
    resultContainer.innerHTML = '';
    resultsSection.classList.add('hidden');

    if (!input) {
        resultsSection.classList.remove('hidden');
        resultContainer.innerHTML = '<p class="error-msg">Please type a valid keyword or destination first! 🎀</p>';
        return;
    }

    // Task 6: Fetch data from the local mock API file
    fetch('travel_recommendation_api.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not stable');
            }
            return response.json();
        })
        .then(data => {
            // Task 6 Requirement: Confirm access within console tools
            console.log("Successfully fetched application data context:", data);

            // Task 7 & 8: Target parsing matching variants
            if (input === 'beach' || input === 'beaches') {
                displayResults(data.beaches, 'America/New_York'); // Sample zone context
            } else if (input === 'temple' || input === 'temples') {
                displayResults(data.temples, 'Asia/Kolkata');
            } else {
                // Check if user specified a country by matching names
                const matchedCountry = data.countries.find(c => c.name.toLowerCase() === input);
                if (matchedCountry) {
                    // Pass cities array down to matching parameters 
                    displayResults(matchedCountry.cities, 'Asia/Tokyo');
                } else {
                    resultsSection.classList.remove('hidden');
                    resultContainer.innerHTML = '<p class="error-msg">We couldn\'t find any matches for that keyword. Try "beaches", "temples", or a country! 💕</p>';
                }
            }
        })
        .catch(error => {
            console.error('Data retrieval failed completely:', error);
            resultsSection.classList.remove('hidden');
            resultContainer.innerHTML = '<p class="error-msg">Oh snap! An error happened while grabbing your recommendations.</p>';
        });
}

// Task 8 & 10: Dynamic Grid Renderer with Clock Implementation
function displayResults(items, fallbackTimeZone) {
    resultsSection.classList.remove('hidden');

    items.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.classList.add('result-card');

        // Task 10: Run local dynamic conversion calculations 
        const clockOptions = { 
            timeZone: fallbackTimeZone, 
            hour12: true, 
            hour: 'numeric', 
            minute: 'numeric', 
            second: 'numeric' 
        };
        const localFormattedTime = new Date().toLocaleTimeString('en-US', clockOptions);

        itemCard.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}">
            <div class="result-card-body">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <span class="time-badge">🕒 Local Time: ${localFormattedTime}</span>
            </div>
        `;
        resultContainer.appendChild(itemCard);
    });
}

// Task 9: Clear UI Inputs and Remove Target Cards completely
function clearResults() {
    document.getElementById('destinationInput').value = '';
    resultContainer.innerHTML = '';
    resultsSection.classList.add('hidden');
    console.log("Interface resets processed cleanly.");
}

// Single-Page Routing helper to fulfill Task 4 Navigation Rules
function showPage(pageId) {
    document.getElementById('homePage').classList.add('hidden');
    document.getElementById('aboutPage').classList.add('hidden');
    document.getElementById('contactPage').classList.add('hidden');

    // Display targeted layout frame smoothly
    document.getElementById(`${pageId}Page`).classList.remove('hidden');

    // Task 4 Constraint: Navbar must hide the search components if viewing About or Contact
    if (pageId === 'home') {
        navSearchWrapper.classList.remove('hidden');
    } else {
        navSearchWrapper.classList.add('hidden');
    }
}

// Global Event Listeners setup
btnSearch.addEventListener('click', searchCondition);
btnClear.addEventListener('click', clearResults);