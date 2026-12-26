// What every finished event costs, on top of the choice itself.
const travelDay = {
    stamina: -10,
    morale: -10,
    money: -10,
    fuel: -10,
    tension: 10,
    distanceRemaining: -100,
    day: 1
};

function clampStat(value) {
    return Math.max(0, Math.min(100, value));
}

// Money is the only stat without a cap.
function fixStats() {
    player.stamina = clampStat(player.stamina);
    player.morale = clampStat(player.morale);
    player.tension = clampStat(player.tension);
    car.fuel = clampStat(car.fuel);
    car.distanceRemaining = Math.max(0, car.distanceRemaining);
}

function applyEffect(effect) {
    for (const [stat, amount] of Object.entries(effect)) {
        statOwner(stat)[stat] += amount;
    }

    fixStats();
    updateStats();
}

// Endings replace the page, so the Back button can't return to a finished event.
// "tripOver" is cleared when a new trip starts.
function endTrip(page) {
    localStorage.setItem("tripOver", page);
    window.location.replace(page);
}

function findLosingStat() {
    if (car.fuel <= 0) return "Fuel";
    if (player.money <= 0) return "Money";
    if (player.stamina <= 0) return "Stamina";
    if (player.morale <= 0) return "Morale";
    if (player.tension >= 100) return "Tension";

    return null;
}

function checkGameOver() {
    const losingStat = findLosingStat();

    if (!losingStat) return false;

    endTrip(`GameOverPages/GameOver${losingStat}.html`);
    return true;
}

function checkWin() {
    if (car.distanceRemaining > 0) return false;

    endTrip("Win.html");
    return true;
}

function pickEvent() {
    // Refreshing the page brings back the same event, so a bad one can't be dodged.
    const waitingTitle = localStorage.getItem("eventInProgress");
    const waitingEvent = gameEvents.find(event => event.title === waitingTitle);

    if (waitingEvent) return waitingEvent;

    const lastTitle = localStorage.getItem("lastEvent");
    const freshEvents = gameEvents.filter(event => event.title !== lastTitle);

    return freshEvents[Math.floor(Math.random() * freshEvents.length)];
}

async function nextEvent() {
    await new Promise(resolve => setTimeout(resolve, 400));

    const event = pickEvent();

    localStorage.setItem("eventInProgress", event.title);

    await showEvent(event);
}

function handleChoice(event, choice) {
    // This event is settled. The next one will be a different one.
    localStorage.setItem("lastEvent", event.title);
    localStorage.removeItem("eventInProgress");

    applyEffect(choice.effect);

    if (checkGameOver()) return;

    applyEffect(travelDay);
    savePlayerData();

    if (checkGameOver() || checkWin()) return;

    clearEventUI();
    window.location.replace("Game.html");
}
