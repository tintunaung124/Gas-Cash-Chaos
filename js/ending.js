// Shared by Win.html and the game over pages.

const daysOnRoad = parseInt(localStorage.getItem("playerDay")) || 1;
const distanceLeft = localStorage.getItem("carDistanceRemaining");

const totalDistance = 700;
const trip = distanceLeft === null
    ? 0
    : Math.max(0, Math.min(1, 1 - parseInt(distanceLeft) / totalDistance));

document.getElementById("DayValue").textContent = daysOnRoad;
document.getElementById("DestinationValue").textContent =
    Math.round(trip * 100) + "%";
document.documentElement.style.setProperty("--trip", trip);

// A new trip starts with full stats. The chosen driver is kept.
document.querySelector(".Again").addEventListener("click", function () {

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

});
