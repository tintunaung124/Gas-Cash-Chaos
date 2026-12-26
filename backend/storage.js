// Saves the trip in the browser with localStorage.

// Each saved key and the stat it holds.
const savedStats = {
    playerStamina: "stamina",
    playerMoney: "money",
    playerMorale: "morale",
    playerTension: "tension",
    playerDay: "day",
    carFuel: "fuel",
    carDistanceRemaining: "distanceRemaining"
};

function statOwner(stat) {
    return stat in player ? player : car;
}

function savePlayerData() {
    for (const [key, stat] of Object.entries(savedStats)) {
        localStorage.setItem(key, statOwner(stat)[stat]);
    }
}

function loadPlayerData() {
    // A finished trip can't be continued with the Back button.
    const tripOver = localStorage.getItem("tripOver");

    if (tripOver) {
        window.location.replace(tripOver);
    }

    for (const [key, stat] of Object.entries(savedStats)) {
        const saved = localStorage.getItem(key);

        if (saved !== null) {
            statOwner(stat)[stat] = parseInt(saved);
        }
    }
}

// A new trip starts with full stats. The chosen driver is kept.
function resetTrip() {
    [...Object.keys(savedStats), "tripOver", "eventInProgress"]
        .forEach(key => localStorage.removeItem(key));
}
