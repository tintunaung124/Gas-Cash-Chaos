const background = document.querySelector('.Background');
const instruction = document.querySelector('.Instruction');
const eventIcon = document.querySelector('#EventIcon');

const pauseMenu = document.querySelector(".PauseMenu");
const resumeButton = document.getElementById("ResumeButton");
const pauseToHomeButton = document.getElementById("PauseToHomeButton");
const mobileDriveButton = document.getElementById("MobileDriveButton");
const mobilePauseButton = document.getElementById("MobilePauseButton");

let inertiaTimer;
let eventTimer;

// Driving time left until the next event. Stopping pauses it.
let timeToEvent = 2500;
let drivingSince = 0;

let isDriving = false;
let eventActive = false;
let isPaused = false;

// The scenery, wheels and van all animate while .Background has "move".
function setMoving(moving){
    background.classList.toggle('move', moving);
}

// Put the chosen driver behind the wheel: image, then position and size.
const drivers = {
    "0": ["../images/driver-compass.webp", 264, 51, 143, 320],
    "1": ["../images/driver-mustachio.webp", 236, 46, 170, 295],
    "2": ["../images/driver-milo.webp", 236, 50, 140, 311]
};

const driver = drivers[localStorage.getItem("selectedCharacterID")] || drivers["2"];
const driverImage = document.getElementById("DriverImage");

["href", "x", "y", "width", "height"].forEach(function(name, i){
    driverImage.setAttribute(name, driver[i]);
});

function stopEventTimer(){
    clearTimeout(eventTimer);

    if (isDriving) timeToEvent -= performance.now() - drivingSince;
}

function startMovement(){
    if (isDriving || eventActive || isPaused) return;

    isDriving = true;
    drivingSince = performance.now();

    clearTimeout(inertiaTimer);

    inertiaTimer = setTimeout(function(){

        if (isPaused) return;

        setMoving(true);

        instruction.classList.add('fade-out');
    }, 100);

    eventTimer = setTimeout(function(){
        if (!isPaused){
            triggerEvent();
        }
    }, Math.max(0, timeToEvent));
}

function stopMovement(){
    if (!isDriving) return;

    stopEventTimer();

    isDriving = false;

    clearTimeout(inertiaTimer);

    inertiaTimer = setTimeout(function(){
        setMoving(false);

        instruction.classList.remove('fade-out');    
    }, 400);
}

function forceStop(){
    stopEventTimer();

    isDriving = false;

    clearTimeout(inertiaTimer);

    setMoving(false);
}

function pauseGame(){
    if (eventActive) return;

    isPaused = true;

    forceStop();

    pauseMenu.classList.add("active");
}

function resumeGame(){
    isPaused = false;
    pauseMenu.classList.remove("active");
    instruction.classList.remove("fade-out");
}

function triggerPause(){
    if(eventActive) return;

    if(isPaused){
        resumeGame();
    } else{
        pauseGame();
    }
}

function triggerEvent(){
    eventActive = true;
    forceStop();
    eventIcon.classList.add('show');
}

eventIcon.addEventListener('click', function(){
    window.location.replace('Event.html');
});

// The van stops only when every drive key is up.
const driveKeys = ['d', 'arrowright'];
const heldKeys = new Set();

document.addEventListener('keydown', function(event){
    const key = event.key.toLowerCase();

    if (driveKeys.includes(key)){
        heldKeys.add(key);
        startMovement();
    }
});

document.addEventListener('keyup', function(event){
    heldKeys.delete(event.key.toLowerCase());

    if (heldKeys.size === 0){
        stopMovement();
    }
});

// Leaving the window hides the key release from us, so stop there too.
window.addEventListener('blur', function(){
    heldKeys.clear();
    stopMovement();
});

// Coming back with the Back button: start from the saved trip, not an old copy of the page.
window.addEventListener('pageshow', function(event){
    if (event.persisted) window.location.reload();
});

document.addEventListener('keydown', function(event){
    if (event.key === "Escape"){
        triggerPause();
        return;
    }
})

resumeButton.addEventListener('click', function(){
    resumeGame();
});

pauseToHomeButton.addEventListener('click', function(){
    window.location.href = "../../index.html";
});

if (mobileDriveButton) {
    mobileDriveButton.addEventListener('pointerdown', function(event){
        event.preventDefault();
        mobileDriveButton.setPointerCapture(event.pointerId);
        startMovement();
    });

    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function(eventName){
        mobileDriveButton.addEventListener(eventName, stopMovement);
    });
}

if (mobilePauseButton) {
    mobilePauseButton.addEventListener('click', triggerPause);
}
