const typingSpeed = 20;

let skipTyping = false;

async function typeWriter(text, elementId) {
    const element = document.getElementById(elementId);

    // The untyped part is already in place but hidden, so the page never jumps.
    const typed = document.createElement("span");
    const untyped = document.createElement("span");

    untyped.style.visibility = "hidden";
    element.replaceChildren(typed, untyped);

    skipTyping = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    for (let i = 0; i < text.length && !skipTyping; i++) {
        typed.textContent = text.slice(0, i + 1);
        untyped.textContent = text.slice(i + 1);

        await new Promise(resolve => setTimeout(resolve, typingSpeed));
    }

    element.textContent = text;
}

// Danger marks a stat that is close to ending the trip.
function showStat(name, value, isDanger) {
    document.getElementById(name + "Value").textContent = value;
    document.getElementById(name + "Stats").classList.toggle("danger", isDanger);
}

function showBarStat(name, value, isDanger) {
    showStat(name, value, isDanger);
    document.getElementById(name + "Bar").style.width = value + "%";
}

function updateStats() {
    showBarStat("Fuel", car.fuel, car.fuel <= 30);
    showBarStat("Stamina", player.stamina, player.stamina <= 30);
    showBarStat("Morale", player.morale, player.morale <= 30);
    showBarStat("Tension", player.tension, player.tension >= 70);
    showStat("Money", "$" + player.money, player.money <= 30);

    document.getElementById("DayValue").textContent = player.day;

    const trip = 1 - car.distanceRemaining / totalDistance;

    // position of the little van on the trip bar
    document.documentElement.style.setProperty("--trip", trip);
    document.getElementById("DestinationValue").textContent = Math.round(trip * 100) + "%";
}

function clearEventUI() {
    document.getElementById("event-title").textContent = "";
    document.getElementById("event-description").textContent = "";
    document.getElementById("choices").replaceChildren();
}

// A tag with the stat's icon, name and change, coloured by whether it helps or hurts the trip.
function createEffectTag(stat, amount) {
    const name = stat[0].toUpperCase() + stat.slice(1);

    // Every stat is good to gain, except tension.
    const helps = stat === "tension" ? amount < 0 : amount > 0;

    const tag = document.createElement("span");
    tag.className = "Effect " + (helps ? "good" : "bad");
    tag.append(
        document.querySelector("#" + name + "Stats svg").cloneNode(true),
        name + " " + (amount > 0 ? "+" : "\u2212") +
        (stat === "money" ? "$" : "") + Math.abs(amount)
    );

    return tag;
}

function createChoiceButton(event, choice) {
    const label = document.createElement("span");
    label.className = "Choice";
    label.textContent = choice.text;

    const tags = document.createElement("span");
    tags.className = "Effects";

    for (const [stat, amount] of Object.entries(choice.effect)) {
        tags.append(createEffectTag(stat, amount));
    }

    const button = document.createElement("button");
    button.append(label, tags);
    button.addEventListener("click", () => handleChoice(event, choice));

    return button;
}

async function showEvent(event) {
    document.getElementById("event-picture").src = event.background;
    document.getElementById("event-title").textContent = event.title;

    await typeWriter(event.description, "event-description");

    document.getElementById("choices").replaceChildren(
        ...event.choices.map(choice => createChoiceButton(event, choice))
    );
}
