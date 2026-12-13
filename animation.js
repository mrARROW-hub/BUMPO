const character = document.querySelector(".character");
const animations = {
    idle: { row: 0, frames: 6 },
    runLeft: { row: 1, frames: 8 },
    runRight: { row: 2, frames: 8 },
    raiseHand: { row: 3, frames: 6 },
    standSit: { row: 4, frames: 6 },
    crying: { row: 5, frames: 8 },
    scratching: { row: 6, frames: 6 },
    jumping: { row: 7, frames: 6 },
    licking: { row: 8, frames: 6 }
};
let currentFrame = 0;
let currentAnimation = animations.idle;
let animationTimer;
let jumpDirection = "right";

function playAnimation(name, speed = 300, loop = false, repetitions = 1) {
    const animation = animations[name];
    if (!animation) return;

    clearInterval(animationTimer);

    currentAnimation = animation;
    currentFrame = 0;
    let completedRepetitions = 0;

    animationTimer = setInterval(() => {
        const x = (currentFrame / 7) * 100;
        const y = (currentAnimation.row / 8) * 100;

        character.style.backgroundPosition = `${x}% ${y}%`;
        if (currentAnimation === animations.runLeft) {
        window.glitch.moveWindowBy( 8, 0);
        };
        if (currentAnimation === animations.runRight) {
        window.glitch.moveWindowBy( -8, 0);
        };
        if (currentAnimation === animations.jumping) {
            const horizontalMovement = jumpDirection === "right" ? -12:12;
            if (currentFrame <= 2) {
        window.glitch.moveWindowBy(horizontalMovement, -10);
        } else {
        window.glitch.moveWindowBy(horizontalMovement, 10);
        }
        }

        if (currentFrame === currentAnimation.frames - 1) {
            completedRepetitions++;

            if (!loop && completedRepetitions >= repetitions) {
                clearInterval(animationTimer);
                if (handlingCollision) {
                handlingCollision = false;
    }
                playAnimation("idle", 180, true);
                scheduleNextAction();
                return;
            }

            currentFrame = 0;
        } else {
            currentFrame++;
        }
    }, speed);
}

const randomActions = [
    { name: "scratching", repetitions: 5 },
    { name: "licking", repetitions: 4 },
    { name: "raiseHand", repetitions: 1 },
    { name: "standSit", repetitions: 1 },
    { name: "runLeft", repetitions: 5 },
    { name: "runRight", repetitions: 5 },
    { name: "jumping", repetitions: 2 }
];

function chooseRandomAction() {
    const randomIndex = Math.floor(Math.random() * randomActions.length);
    const action = randomActions[randomIndex];
    if (action.name === "jumping") {
        jumpDirection = Math.random() < 0.5 ? "left" : "right";
    }
    const dialogueCategories = {
        runLeft: "movement",
        runRight: "movement",
        jumping: "movement",
        scratching: "mischief",
        licking: "mischief",
        raiseHand: "greeting",
        standSit: "idle"
    };
    const category = dialogueCategories[action.name];
    if (category) {
        if (action.name === "runLeft" || action.name === "runRight") {
        showDialogue(category, true);
        showDialogue(category);
    }
    }
    playAnimation(action.name, 180, false, action.repetitions);
}
character.addEventListener("dblclick", () => {
    jumpDirection = Math.random() < 0.5 ? "left" : "right";

    showDialogue("doubleTap", true);
    playAnimation("jumping", 180, false, 2);
});

function scheduleNextAction() {
    const delay = Math.random() * 4000 + 3000;

    setTimeout(() => {
        chooseRandomAction();
    }, delay);
}

let handlingCollision = false;

window.glitch.onMovementBlocked((data) => {
    if (handlingCollision) return;

    if (
        currentAnimation !== animations.runLeft &&
        currentAnimation !== animations.runRight
    ) {
        return;
    }

    handlingCollision = true;

    const oppositeDirection =
        data.direction === "left" ? "runLeft" : "runRight";

    playAnimation(oppositeDirection, 180, false, 2);
});

playAnimation("idle", 180, true);
scheduleNextAction();