const dialogue = {
    idle: [
        "Are you just going to stare at me?",
        "I could be doing something important.",
        "This is my resting face.",
        "Hello? Entertainment, please.",
        "I'm bored. Fix that."
    ],

    movement: [
        "Wheeeee!",
        "Make way, royalty coming through.",
        "I meant to do that.",
        "Can't catch me!",
        "Watch your screen!"
    ],

    greeting: [
        "Oh, you're finally here.",
        "Well, look who showed up.",
        "Greetings, tiny human.",
        "Missed me? Obviously."
    ],

    complaint: [
        "HEY! Watch where you're going!",
        "I just hit a wall. Brilliant.",
        "Could you be more careful?",
        "My kingdom has terrible boundaries."
    ],

    encouragement: [
        "You've got this. Probably.",
        "Keep going, human.",
        "Not bad. For a human.",
        "I believe in you. A little."
    ],

    mischief: [
        "I definitely didn't touch anything.",
        "What? I did nothing.",
        "Your desktop looked boring.",
        "Let's cause some problems."
    ],
    doubleTap: [
    "EXCUSE ME?! I was relaxing!",
    "Do I look like a button to you?",
    "TAP ME AGAIN. I DARE YOU.",
    "You summoned royalty. Now what?",
    "STOP POKING THE CAPYBARA!",
    "I charge for interactions, you know.",
    "Was that supposed to impress me?",
    "Personal space. Ever heard of it?"
]
};

let lastDialogueTime = 0;
let hideDialogueTimer = null;

const DIALOGUE_COOLDOWN = 10000;
const DIALOGUE_DISPLAY_TIME = 3000;

function showDialogue(category, force = false) {
    const messages = dialogue[category];
    if (!messages) return;

    const now = Date.now();
    if (!force && now - lastDialogueTime < DIALOGUE_COOLDOWN) {
        return;
    }

    const message = messages[
        Math.floor(Math.random() * messages.length)
    ];

    const textElement = document.getElementById("dialogue-text");
    const dialogueBox = document.querySelector(".dialogue-box");

    if (!textElement || !dialogueBox) return;

    lastDialogueTime = now;

    textElement.textContent = message;
    dialogueBox.style.display = "flex";
    window.glitch.resizeWindow(360, 200);
    clearTimeout(hideDialogueTimer);

    hideDialogueTimer = setTimeout(() => {
    dialogueBox.style.display = "none";
    window.glitch.resizeWindow(111, 120);
    }, DIALOGUE_DISPLAY_TIME);
}

showDialogue("idle");

window.glitch.onStartUpGreeting((message) => {
    const textElement = document.getElementById("dialogue-text");
    const dialogueBox = document.querySelector(".dialogue-box");

    if (!textElement || !dialogueBox) return;
    clearTimeout(hideDialogueTimer);

    textElement.textContent = message;
    dialogueBox.style.display = "flex";

    window.glitch.resizeWindow( 550, 400);
    hideDialogueTimer = setTimeout(() => {
        dialogueBox.style.display = "none";
        window.glitch.resizeWindow(111, 120);
    }, 12000);
});