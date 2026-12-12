const character = document.querySelector(".character");
const animations = {
    idle: { row: 0, frames: 6 },
    runLeft: { row: 1, frames: 8 },
    runRight: { row: 2, frames: 8 },
    raiseHand: { row: 3, frames: 8 },
    standSit: { row: 4, frames: 8 },
    crying: { row: 5, frames: 8 },
    scratching: { row: 6, frames: 8 },
    jumping: { row: 7, frames: 8 },
    licking: { row: 8, frames: 8 }
}
let currentFrame = 0;
let currentAnimation = animations.idle;
let animationTimer;
function playAnimation(name, speed = 180) {
    const animation = animations[name];
    if (!animation) return;

    clearInterval(animationTimer);

    currentAnimation = animation;
    currentFrame = 0;

    animationTimer = setInterval(() => {
        character.style.backgroundPosition =
            `${-currentFrame * 110.75}px ${-currentAnimation.row * 120}px`;

        currentFrame = (currentFrame + 1) % currentAnimation.frames;
    }, speed);
}


playAnimation("idle");