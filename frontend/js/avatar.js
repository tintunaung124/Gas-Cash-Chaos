// Names are indexed by character ID. event.js uses the same IDs.
const characterNames = [
    "Captain Compass",
    "Professor Mustachio",
    "Broccoli Milo"
];

const driverInputs = Array.from(
    document.querySelectorAll('input[name="driver"]')
);

// Slide the sun behind the chosen driver: -1 left, 0 middle, 1 right.
function moveSun(input) {
    document.documentElement.style.setProperty(
        "--pick",
        driverInputs.indexOf(input) - 1
    );
}

function selectCharacter(input) {

    const id = Number(input.value);

    localStorage.setItem("selectedCharacterID", id);
    localStorage.setItem("selectedCharacterName", characterNames[id]);

    moveSun(input);

    document.getElementById("status").textContent =
        characterNames[id] + " is driving.";
}

driverInputs.forEach(function (input) {
    input.addEventListener("change", function () {
        selectCharacter(input);
    });
});

// Show the driver chosen on an earlier visit.
const savedID = localStorage.getItem("selectedCharacterID");
const savedInput = driverInputs.find(function (input) {
    return input.value === savedID;
});

if (savedInput) {
    savedInput.checked = true;
    moveSun(savedInput);
}
