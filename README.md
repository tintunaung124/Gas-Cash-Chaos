# Gas, Cash & Chaos

![Demo: pick a driver, start the trip, drive, and choose what to do at a free buffet](docs/demo.gif)

Gas, Cash & Chaos is a browser-based road-trip game built with HTML, CSS, and JavaScript.

You are the only driver available for a summer trip to the beach. Keep the car moving, respond to random events, and manage fuel, money, stamina, morale, and tension until you reach the destination.

The game stores your selected character and current progress in the browser with `localStorage`.

## Game features

- Three selectable characters
- Random events with choices that change your stats
- Six possible endings, including one successful ending
- A gallery that shows all six endings
- A pause menu and an in-game progress display

## How to run the game locally

The game has no package dependencies or build step.

1. Clone this repository.
```bash
git clone https://github.com/tintunaung124/Gas-Cash-Chaos
```

2. Open the `Gas-Cash-Chaos` folder.
3. Open `index.html` in a modern web browser.

You can also serve the project with a local web server. For example, if you have the VS Code Live Server extension, right-click `index.html` and select **Open with Live Server**.

## How to play

1. Select **Avatar** from the main menu to choose a character.
2. Select **Play** to start a new trip.
3. Hold `D` or the right arrow key to drive.
4. Select the road sign when it appears.
5. Choose an action during each event and watch how it changes your stats.
6. Press `Esc` to pause or resume the game.

Reach the destination before fuel, money, stamina, or morale reaches zero. The trip also ends if tension reaches 100.

Play the live version of the game at [Gas, Cash & Chaos on GitHub Pages](https://tintunaung124.github.io/Gas-Cash-Chaos/).


## Project structure

The code is split into two parts. The **frontend** is everything the player sees and clicks. The **backend** is the game logic: the events, the rules, the stats, and the saved trip.

There is no server. Both parts run in the browser, so the game works on GitHub Pages and by opening `index.html`.

```text
Gas-Cash-Chaos/
|-- index.html              # Main menu (stays here so GitHub Pages can find it)
|-- frontend/
|   |-- pages/              # Avatar, Prologue, Game, Event, Gallery, Info, Win
|   |   `-- GameOverPages/  # The five losing endings
|   |-- css/                # Page styles
|   |-- js/                 # Buttons, driving, typing text, click sound, and other screen behavior
|   |-- images/             # Characters, scenery, clouds, and event pictures
|   `-- fonts/              # Lettering
|-- backend/
|   |-- data/events.js      # Every event, its choices, and their effects
|   |-- models/             # Starting stats for the player and the car
|   |-- gameRules.js        # Picks events, applies choices, and checks for endings
|   `-- storage.js          # Saves, loads, and resets the trip (localStorage)
|-- docs/demo.gif           # The demo at the top of this page
|-- linkedin/               # Gameplay videos and thumbnail for LinkedIn
`-- README.md
```

## Contributors

- [Tin Tun Aung](https://github.com/tintunaung124)
- [Edga Thiha](https://github.com/edgathiha)
