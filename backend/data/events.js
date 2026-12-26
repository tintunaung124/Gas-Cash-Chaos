const gameEvents = [
    {
        title: "The Gas Station Talent Show",
        description: "You stop at a roadside gas station and discover a town hosting a 'Highway Talent Show' with free fuel and snacks as prizes. An organizer invites your group to participate while friends scramble to create a performance. Joining could earn rewards but cost valuable time.",
        background: "../images/TalentShow.webp",
        choices: [
            {
                text: "Join the talent show for prizes and laughs.",
                effect: { fuel: -12, money: 30, morale: 15 }
            },
            {
                text: "Skip the show and continue your journey.",
                effect: { fuel: 15, morale: -12, tension: -6 }
            }
        ]
    },
    {
        title: "It's Raining Money....!",
        description: "While driving along a highway, you realize dollar bills are drifting through the air after an armored truck lost cash on the road. Drivers abandon their cars to grab the money, throwing traffic into chaos as your friends stare in disbelief.",
        background: "../images/RainMoney.webp",
        choices: [
            {
                text: "Pull over and help yourself to the flying money.",
                effect: { stamina: -12, fuel: 12, money: 60 }
            },
            {
                text: "Slow driving lets someone grab roadside cash.",
                effect: { fuel: -12, money: 30, morale: 15 }
            }
        ]
    },
    {
        title: "The Suspicious Lottery Vendor",
        description: "At a dusty roadside market, a cheerful vendor offers the last 'Ultra Fortune Road Trip Tickets,' claiming one holds an unbelievable prize. The situation seems suspicious, yet the vendor’s confidence and sparkling tickets quickly capture everyone’s attention and curiosity.",
        background: "../images/Vendor.webp",
        choices: [
            {
                text: "Buy one ticket and test your luck.",
                effect: { money: 100 }
            },
            {
                text: "Buy extra tickets just in case.",
                effect: { fuel: -12, money: 30, morale: 15 }
            }
        ]
    },
    {
        title: "The Witch Market",
        description: "While traveling through a foggy forest, your group discovers a hidden night market selling glowing herbs, bottled lightning, and other strange goods. The bizarre atmosphere leaves everyone wondering whether the vendors are harmless eccentrics or something much more supernatural.",
        background: "../images/The Witch Market.webp",
        choices: [
            {
                text: "Buy the mysterious cursed spoon.",
                effect: { fuel: 15, money: -30, tension: -3 }
            },
            {
                text: "Buy glowing frog chocolates.",
                effect: { stamina: 12, money: -30, morale: 15 }
            }
        ]
    },
    {
        title: "The Suspicious Free Buffet",
        description: "At a roadside rest stop, your group discovers a huge buffet loaded with food beneath a sign reading 'FREE FOR TRAVELERS.' There are no cooks, staff, or explanations. The food smells incredible, but everyone questions whether accepting it is wise.",
        background: "../images/Buffet.webp",
        choices: [
            {
                text: "Eat the mysterious free buffet.",
                effect: { stamina: 12, money: -30, morale: -15 }
            },
            {
                text: "Ignore it and keep driving.",
                effect: { stamina: -15, fuel: 12, morale: -12 }
            }
        ]
    },
    {
        title: "The Car Alarm Symphony",
        description: "While stopping for supplies, nearby car alarms suddenly begin sounding one after another. Within moments the parking lot becomes a chaotic orchestra of horns and flashing lights. Drivers stare suspiciously at your group as everyone debates whether to investigate or leave.",
        background: "../images/CarAlarm.webp",
        choices: [
            {
                text: "Stay and investigate the alarms.",
                effect: { stamina: -15, morale: 12 }
            },
            {
                text: "Leave before things get worse.",
                effect: { stamina: 12, fuel: -15 }
            }
        ]
    },
    {
        title: "The Mysterious Engine Noise",
        description: "While driving down the highway, the car begins making strange clunking noises from beneath the hood. The vehicle still works normally, but concern spreads through the group. Everyone debates stopping to inspect the problem or continuing toward the next town.",
        background: "../images/EngineNoise.webp",
        choices: [
            {
                text: "Stop and inspect the engine.",
                effect: { fuel: 12, money: -30, tension: 6 }
            },
            {
                text: "Ignore it and keep driving.",
                effect: { stamina: 12, fuel: -12, money: -60 }
            }
        ]
    },
    {
        title: "The Portal in the Cornfield",
        description: "Passing endless farmland, your group discovers a glowing portal hidden within a cornfield. Strange energy pulses from the floating circle as distant echoes drift through it. Curiosity grows while everyone argues whether entering could be incredible or extremely dangerous.",
        background: "../images/Portal.webp",
        choices: [
            {
                text: "Drive straight into the portal.",
                effect: { fuel: 15, tension: 6 }
            },
            {
                text: "Leave and forget it existed.",
                effect: { stamina: 12, morale: -12 }
            }
        ]
    },
    {
        title: "The Traffic Light",
        description: "Your group reaches an empty intersection where a traffic light remains red for an unusually long time. No other cars appear nearby. As patience wears thin, the pedestrian button suddenly presses itself, making the already strange situation feel even stranger.",
        background: "../images/TrafficLights.webp",
        choices: [
            {
                text: "Wait for the light to change.",
                effect: { tension: 12 }
            },
            {
                text: "Run the light and move on.",
                effect: { fuel: -15, money: -30, morale: 12 }
            }
        ]
    }
];
