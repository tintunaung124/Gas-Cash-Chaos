// The chosen driver stands on both sides of the story. Milo steps in if nobody was picked.
const driverPictures = {
    "0": "../images/point-compass.webp",
    "1": "../images/point-mustachio.webp",
    "2": "../images/point-milo.webp"
};

const characterID =
    localStorage.getItem("selectedCharacterID");

document.querySelectorAll(".Driver").forEach(function (picture) {
    picture.src = driverPictures[characterID] || driverPictures["2"];
});

// Click the story to finish the typing straight away.
document.querySelector(".Story").addEventListener("click", function () {
    skipTyping = true;
});
