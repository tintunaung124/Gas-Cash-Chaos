const typingSpeed = 20;

let skipTyping = false;

async function typeWriter(text, elementId) {

    const element =
    document.getElementById(elementId);

    // The untyped part is already in place but hidden, so the page never jumps.
    const typed = document.createElement("span");
    const untyped = document.createElement("span");

    untyped.style.visibility = "hidden";
    element.replaceChildren(typed, untyped);

    skipTyping = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    for (let i = 0; i < text.length && !skipTyping; i++) {

        typed.textContent = text.slice(0, i + 1);
        untyped.textContent = text.slice(i + 1);

        await new Promise(function(resolve){

            setTimeout(resolve, typingSpeed);

        });
    }

    element.textContent = text;
}

// Fill a dashboard bar and flag it when the stat is close to ending the trip.
function setBar(elementId, value, isDanger) {

    const bar = document.getElementById(elementId);

    if (!bar) return;

    bar.style.width = Math.max(0, Math.min(100, value)) + "%";
    bar.closest(".Stats").classList.toggle("danger", isDanger);

}

function updateStats() {

    setBar("FuelBar", car.fuel, car.fuel <= 30);
    setBar("StaminaBar", player.stamina, player.stamina <= 30);
    setBar("MoraleBar", player.morale, player.morale <= 30);
    setBar("TensionBar", player.tension, player.tension >= 70);

    if (document.getElementById("MoneyStats"))
        document.getElementById("MoneyStats").classList.toggle(
            "danger", player.money <= 30
        );

    if (document.getElementById("FuelValue"))
        document.getElementById("FuelValue").textContent =
        car.fuel;

    if (document.getElementById("StaminaValue"))
        document.getElementById("StaminaValue").textContent =
        player.stamina;

    if (document.getElementById("MoraleValue"))
        document.getElementById("MoraleValue").textContent =
        player.morale;

    if (document.getElementById("MoneyValue"))
        document.getElementById("MoneyValue").textContent =
        "$" + player.money;

    if (document.getElementById("TensionValue"))
        document.getElementById("TensionValue").textContent =
        player.tension;

    if (document.getElementById("DayValue"))
        document.getElementById("DayValue").textContent =
        player.day;

    updateDestination();

    checkGameOver();

}

function updateDestination() {

    const totalDistance = 700;
    const distanceTravelled = totalDistance - car.distanceRemaining;

    let progressPercent = (distanceTravelled / totalDistance) * 100;

    progressPercent = Math.max(0, Math.min(100, progressPercent));

    // position of the little van on the trip bar
    document.documentElement.style.setProperty("--trip", progressPercent / 100);

    if (document.getElementById("DestinationProgress")) {
        document.getElementById("DestinationProgress").value = progressPercent;
    }

    if (document.getElementById("DestinationValue")) {
        document.getElementById("DestinationValue").textContent =
        Math.round(progressPercent) + "%";
    }

}

function updateBackground(imagePath) {

    if (!imagePath) {
        return;
    }

    document.getElementById("event-picture").src = imagePath;
}

function clearEventUI() {

    document.getElementById("event-title").textContent = "";

    document.getElementById("event-description").textContent = "";

    document.getElementById("choices").innerHTML = "";

}

// Turn each "+12" in a choice into a tag with the stat's icon and name,
// coloured by whether it helps or hurts the trip.
function labelEffects(button) {

    const tags = document.createElement("span");
    tags.className = "Effects";

    button.querySelectorAll("span").forEach(function (effect) {

        const stat = effect.className;
        const name = stat[0].toUpperCase() + stat.slice(1);
        const amount = parseInt(effect.textContent);

        // Every stat is good to gain, except tension.
        const helps = stat === "tension" ? amount < 0 : amount > 0;

        const tag = document.createElement("span");
        tag.className = "Effect " + (helps ? "good" : "bad");
        tag.append(
            document.querySelector("#" + name + "Stats svg").cloneNode(true),
            name + " " + (amount > 0 ? "+" : "\u2212") +
            (stat === "money" ? "$" : "") + Math.abs(amount)
        );

        tags.append(tag);
        effect.remove();

    });

    button.querySelector("br").remove();

    const label = document.createElement("span");
    label.className = "Choice";
    label.textContent = button.textContent.trim();

    button.replaceChildren(label, tags);

}

function createChoiceButtons(event) {

    let html = "";

    for (let i = 0; i < event.choices.length; i++) {

        html += `

            <button onclick="handleChoice(${i})">

                ${event.choices[i].text}

            </button>

        `;

    }

    document.getElementById("choices").innerHTML =
    html;

    document.querySelectorAll("#choices button").forEach(labelEffects);

}

function handleChoice(choiceIndex) {

    let choice =
    currentEvent.choices[choiceIndex];

    // This event is settled. The next one will be a different one.
    localStorage.setItem("lastEvent", currentEvent.title);
    localStorage.removeItem("eventInProgress");

    applyEffect(choice.effect);

    const gameOverAfterChoice = checkGameOver();

    if (gameOverAfterChoice) {
        return;
    }

    completeEventProgress();

    const gameOverAfterBaseDrain = checkGameOver();

    if (gameOverAfterBaseDrain) {
        return;
    }
    
    const won = checkWin();

    if (won) {
        return;
    }

    currentEvent = null;

    clearEventUI();

    savePlayerData();

    window.location.replace("Game.html");

}

async function showEvent(event) {

    if (!event) {

        return;

    }

    currentEvent = event;

    updateBackground(event.background);

    document.getElementById("event-title").textContent =
    event.title;

    await typeWriter(
        event.description,
        "event-description"
    );

    createChoiceButtons(event);

}