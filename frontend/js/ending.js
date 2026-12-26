// Shared by Win.html and the game over pages.

const daysOnRoad = parseInt(localStorage.getItem("playerDay")) || 1;

const totalDistance = 700;
const distanceLeft = localStorage.getItem("carDistanceRemaining") ?? totalDistance;
const trip = 1 - parseInt(distanceLeft) / totalDistance;

document.getElementById("DayValue").textContent = daysOnRoad;
document.getElementById("DestinationValue").textContent = Math.round(trip * 100) + "%";
document.documentElement.style.setProperty("--trip", trip);

document.querySelector(".Again").addEventListener("click", resetTrip);
