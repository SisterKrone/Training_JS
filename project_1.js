const prompt = require("prompt-sync")();

const gameMap = {
    start: {
        message: "You enter a maze, do you want to go left or right?",
        options: {
            left: "bridge",
            right: "dragon"
        }
    },
    bridge: {
        message: "You see a bridge. Do you want to cross it? (yes/no)",
        options: {
            yes: "fallBridge",
            no: "treasure"
        }
    },
    fallBridge: {
        message: "The bridge was weak and broke! You fell... You lost!",
        end: true
    },
    treasure: {
        message: "You avoided the bridge and found a treasure chest! Open it? (yes/no)",
        options: {
            yes: "winTreasure",
            no: "safeExit"
        }
    },
    winTreasure: {
        message: "You found gold and jewels! You win! 🎉",
        end: true
    },
    safeExit: {
        message: "You leave the chest and walk away safely. You survived!",
        end: true
    },
    dragon: {
        message: "You find a sleeping dragon! Do you fight, sneak, or run?",
        options: {
            fight: "loseDragon",
            sneak: "winDragon",
            run: "loseFire"
        }
    },
    loseDragon: {
        message: "The dragon wakes up and defeats you. Game over!",
        end: true
    },
    winDragon: {
        message: "You sneak past the dragon and escape the maze. You win! 🎉",
        end: true
    },
    loseFire: {
        message: "You run, but the dragon hears you and breathes fire! You lost!",
        end: true
    }
};

function playGame() {
    const name = prompt("What is your name? ");
    console.log("Hello", name, "welcome to our adventure game!");

    const shouldWePlay = prompt("Do you want to play? (yes/no) ");

    if (shouldWePlay.toLowerCase() !== "yes") {
        console.log("Okay, maybe next time!");
        return;
    }

    console.log("Alright, let's start!");

    let currentScene = "start";


    while (true) {
        const scene = gameMap[currentScene];
        console.log(scene.message);

        if (scene.end) {
            break;
        }

        const choice = prompt("> ").toLowerCase();

        if (scene.options[choice]) {
            currentScene = scene.options[choice];
        } else {
            console.log("Invalid choice, try again.");
        }
    }
}

playGame();
