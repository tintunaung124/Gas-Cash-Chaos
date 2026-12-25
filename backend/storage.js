// Saves the trip in the browser with localStorage.

function savePlayerData() {

    localStorage.setItem(
        "playerStamina",
        player.stamina
    );

    localStorage.setItem(
        "playerMoney",
        player.money
    );

    localStorage.setItem(
        "playerMorale",
        player.morale
    );

    localStorage.setItem(
        "playerTension",
        player.tension
    );

    localStorage.setItem(
        "carFuel",
        car.fuel
    );

    localStorage.setItem(
        "carDistanceRemaining",
        car.distanceRemaining
    );

    localStorage.setItem(
        "playerDay",
        player.day
    );

}

function loadPlayerData() {

    // A finished trip can't be continued with the Back button.
    const tripOver = localStorage.getItem("tripOver");

    if (tripOver) {
        window.location.replace(tripOver);
    }

    const savedStamina =
    localStorage.getItem("playerStamina");

    const savedMoney =
    localStorage.getItem("playerMoney");

    const savedMorale =
    localStorage.getItem("playerMorale");

    const savedTension =
    localStorage.getItem("playerTension");

    const savedFuel =
    localStorage.getItem("carFuel");

    const savedDistance =
    localStorage.getItem(
        "carDistanceRemaining"
    );

    const savedDay =
    localStorage.getItem("playerDay");

    if (savedStamina !== null) {
        player.stamina =
        parseInt(savedStamina);
    }

    if (savedMoney !== null) {
        player.money =
        parseInt(savedMoney);
    }

    if (savedMorale !== null) {
        player.morale =
        parseInt(savedMorale);
    }

    if (savedTension !== null) {
        player.tension =
        parseInt(savedTension);
    }

    if (savedFuel !== null) {
        car.fuel =
        parseInt(savedFuel);
    }

    if (savedDistance !== null) {
        car.distanceRemaining =
        parseInt(savedDistance);
    }

    if (savedDay !== null) {
        player.day = 
        parseInt(savedDay);
    }

}

// A new trip starts with full stats. The chosen driver is kept.
function resetTrip() {

    [
        "playerStamina",
        "playerMoney",
        "playerMorale",
        "playerTension",
        "playerDay",
        "carFuel",
        "carDistanceRemaining",
        "tripOver",
        "eventInProgress"
    ].forEach(key => localStorage.removeItem(key));

}
