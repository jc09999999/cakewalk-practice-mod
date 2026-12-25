// =====================================
// CAKEWALK PRACTICE SIMULATOR
// =====================================

// ELEMENTS

const mainMenu = document.getElementById("mainMenu");

const game = document.getElementById("game");
const gameImage = document.getElementById("gameImage");

const laserOverlay = document.getElementById("laserOverlay");
const laserButtonOverlay =
    document.getElementById("laserButtonOverlay");

const cameraButtons =
    document.getElementById("cameraButtons");

const cameraToggle =
    document.getElementById("cameraToggle");

// =====================================
// GAME STATE
// =====================================

let camerasOpen = false;
let currentCamera = 1;

// Doors
let leftDoorClosed = false;
let rightDoorClosed = false;

// Lights
let lightsOn = false;

// Lasers
let laser5Active = false;
let laser8Active = false;

let drakoDead = false;
let laughDead = false;
let phantomDead = false;
let scamDead = false;
let despacitoDead = false;
let buildermanDead = false;
let phantomYouDead = false;
let acornDead = false;
let goldenRobloxDead = false;
let chillDinoDead = false;
let johnDoeDead = false;



// =====================================
// CAMERA HITBOXES
// =====================================

const cameras = [
    { id: 1, x: 78.6, y: 27.5, w: 7, h: 10 },
    { id: 2, x: 69.5, y: 31.7, w: 7, h: 10 },
    { id: 3, x: 87.2, y: 35.1, w: 7, h: 10 },
    { id: 4, x: 75.5, y: 46.3, w: 7, h: 10 },
    { id: 5, x: 79.6, y: 53.4, w: 7, h: 10 },
    { id: 6, x: 88.2, y: 55.7, w: 7, h: 10 },
    { id: 7, x: 93.7, y: 59.6, w: 7, h: 10 },
    { id: 8, x: 87.3, y: 71.9, w: 7, h: 17 },
    { id: 9, x: 75.8, y: 77.1, w: 7, h: 10 }
];

// =====================================
// LIGHTING OVERLAYS
// =====================================

// Door crop boundaries.
// These are starting estimates that can be adjusted.

const doorCrops = {
    left: "inset(0% 68% 0% 0%)",
    right: "inset(0% 0% 0% 68%)"
};

// Create an image overlay

function createOverlay(id, zIndex) {

    const img = document.createElement("img");

    img.id = id;
    img.draggable = false;

    img.style.position = "absolute";
    img.style.left = "0";
    img.style.top = "0";
    img.style.width = "100%";
    img.style.height = "100%";

    img.style.objectFit = "fill";
    img.style.pointerEvents = "none";
    img.style.userSelect = "none";

    img.style.zIndex = zIndex;
    img.style.display = "none";

    game.appendChild(img);

    return img;
}

// Left and right door overlays

const leftDoorOverlay =
    createOverlay("leftDoorOverlay", 2);

const rightDoorOverlay =
    createOverlay("rightDoorOverlay", 2);


// =====================================
// IMAGE LOADING
// =====================================

function loadRegularCamera(number) {

    gameImage.onerror = function () {
        gameImage.onerror = null;
        gameImage.src = `cam ${number}.png`;
    };

    gameImage.src = `cam${number}.png`;
}

// =====================================
// OFFICE SYSTEM
// =====================================

function updateOffice() {

    if (camerasOpen) return;

    gameImage.onerror = null;

    // Hide overlays initially

    leftDoorOverlay.style.display = "none";
    rightDoorOverlay.style.display = "none";

    // =================================
    // LIGHTS OFF
    // =================================

    if (!lightsOn) {

        if (leftDoorClosed && rightDoorClosed) {

            gameImage.src = "bothclosed.png";

        }

        else if (leftDoorClosed) {

            gameImage.src = "leftclosed.png";

        }

        else if (rightDoorClosed) {

            gameImage.src = "rightclosed.png";

        }

        else {

            gameImage.src = "office.png";

        }

        return;
    }

    // =================================
    // LIGHTS ON
    // =================================

    // Illuminated office background

    gameImage.src = "lightson.png";

    // LEFT DOOR CLOSED

    if (leftDoorClosed) {

        leftDoorOverlay.src = "leftclosed.png";

        leftDoorOverlay.style.clipPath =
            doorCrops.left;

        leftDoorOverlay.style.display = "block";
    }

    // RIGHT DOOR CLOSED

    if (rightDoorClosed) {

        rightDoorOverlay.src = "rightclosed.png";

        rightDoorOverlay.style.clipPath =
            doorCrops.right;

        rightDoorOverlay.style.display = "block";
    }
}

// =====================================
// LEFT DOOR
// =====================================

function toggleLeftDoor() {

    if (camerasOpen) return;

    leftDoorClosed = !leftDoorClosed;

    console.log(
        "LEFT DOOR:",
        leftDoorClosed ? "CLOSED" : "OPEN"
    );

    updateOffice();
}

// =====================================
// RIGHT DOOR
// =====================================

function toggleRightDoor() {

    if (camerasOpen) return;

    rightDoorClosed = !rightDoorClosed;

    console.log(
        "RIGHT DOOR:",
        rightDoorClosed ? "CLOSED" : "OPEN"
    );

    updateOffice();
}

// =====================================
// LIGHT SYSTEM
// =====================================

function toggleLights(on) {

    if (camerasOpen) return;

    // Ignore repeated keydown events
    if (lightsOn === on) return;

    lightsOn = on;

    updateOffice();

    // Keep existing characters working
    updateBuildermanVisibility();
    updateChillDinoVisibility();
    updateJohnDoeVisibility();

    // Count only when lights turn ON
    if (on) {
        registerChillDinoFlash();
        registerJohnDoeFlash();
    }
}

// =====================================
// LASER SYSTEM
// =====================================

function updateLasers() {

    laserOverlay.style.display = "none";
    laserButtonOverlay.style.display = "none";

    if (!camerasOpen) return;

    let active = false;
    let image = "";

    if (currentCamera === 5) {

        active = laser5Active;
        image = "laser5_on.png";

    }

    else if (currentCamera === 8) {

        active = laser8Active;
        image = "laser8_on.png";

    }

    else {
        return;
    }

    if (!active) return;

    laserOverlay.src = image;
    laserButtonOverlay.src = image;

    if (currentCamera === 5) {

        laserOverlay.style.clipPath =
            "inset(20% 30.5% 55% 59.5%)";

    }

    else if (currentCamera === 8) {

        laserOverlay.style.clipPath =
            "inset(26% 40% 39% 35%)";

    }

    laserButtonOverlay.style.clipPath =
        "inset(48.8% 73% 40.8% 3.5%)";

    laserOverlay.style.display = "block";
    laserButtonOverlay.style.display = "block";
}

// =====================================
// TOGGLE LASERS
// =====================================

function toggleLasers() {

    if (!camerasOpen) return;

    if (currentCamera === 5) {

        laser5Active = !laser5Active;

        console.log(
            "CAM 5 LASERS:",
            laser5Active ? "ON" : "OFF"
        );

    } else if (currentCamera === 8) {

        laser8Active = !laser8Active;

        console.log(
            "CAM 8 LASERS:",
            laser8Active ? "ON" : "OFF"
        );

    } else {
        return;
    }

    updateLasers();

    // Check if both lasers are active
    checkPhantomYouLasers();
}

// =====================================
// SWITCH CAMERAS
// =====================================

function switchCamera(number) {

    if (!camerasOpen) return;

// Only check when switching to a different camera
if (number !== currentCamera) {

    // Drakobloxxer checks whether switching is safe

    if (!drakoCheckCameraSwitch()) {
        return;
    }
}

// Check whether we're actually changing cameras
const changedCamera = number !== currentCamera;

currentCamera = number;

    // Spawn a collectible ticket on camera entry
    spawnCameraTicket(changedCamera);

    // CAM 9 deals with Phantoms
    if (number === 9 && phantomActive) {
    dealWithPhantom();
    }

    // Update Builderman when switching cameras

updateBuildermanVisibility();



    gameImage.onerror = null;

    if (number === 5) {

        gameImage.src = "laser5_off.png";

    }

    else if (number === 8) {

        gameImage.src = "laser8_off.png";

    }

    else {

        loadRegularCamera(number);

    }

    updateLasers();

    console.log("Switched to CAM", number);
}

// =====================================
// CAMERA TOGGLE
// =====================================

function toggleCameras() {

    camerasOpen = !camerasOpen;

    // GOLDEN ROBLOX CAMERA INTERACTION

if (camerasOpen) {

    // Opening cameras counters Golden Roblox
    dealWithGoldenRoblox();

} else {

    // Lowering cameras can spawn him
    goldenRobloxCameraLowered();

}

    // Hide office overlays while using cameras

    leftDoorOverlay.style.display = "none";
    rightDoorOverlay.style.display = "none";

    if (camerasOpen) {

        switchCamera(currentCamera);

    }

    else {

        laserOverlay.style.display = "none";
        laserButtonOverlay.style.display = "none";
        // Hide the camera ticket
        updateCameraTicket();
        updateOffice();
        updateBuildermanVisibility();
    }

    // Update Chill Dino and John Doe when cameras open or close
    updateChillDinoVisibility();
    updateJohnDoeVisibility();
}

// =====================================
// KEYBOARD CONTROLS
// =====================================

document.addEventListener("keydown", event => {

    if (mainMenu.style.display !== "none") return;


    if (event.repeat) return;

    const key = event.key.toLowerCase();

    // =================================
    // CTRL = LIGHTS
    // =================================

if (
    event.code === "ControlLeft" ||
    event.code === "ControlRight"
) {
        event.preventDefault();
        toggleLights(true);
        return;
    }

    // =================================
    // S = CAMERAS
    // =================================

    if (key === "s" && !event.altKey) {

        event.preventDefault();
        toggleCameras();
        return;
    }

    // =================================
    // OFFICE CONTROLS
    // =================================

    if (!camerasOpen) {

        // A = LEFT DOOR

        if (key === "a") {

            event.preventDefault();
            toggleLeftDoor();
            return;

        }

        // D = RIGHT DOOR

        if (key === "d") {

            event.preventDefault();
            toggleRightDoor();
            return;

        }

        return;
    }

    // =================================
    // CAMERA CONTROLS
    // =================================

    // SHIFT = LASERS

    if (
        event.code === "ShiftLeft" ||
        event.code === "ShiftRight"
    ) {

        event.preventDefault();
        if (currentCamera === 2) {
    activateShock();
} else {
    toggleLasers();
}
        return;
    }

    // CAMERA KEYBINDS

    const keybinds = {
        q: 2,
        e: 3,
        a: 5,
        d: 8
    };

    if (keybinds[key]) {

        event.preventDefault();
        switchCamera(keybinds[key]);
        return;
    }

    // NUMBER KEYS

    if (
    key >= "1" &&
    key <= "9"
    ) {

        event.preventDefault();
        switchCamera(Number(key));
    }
});

document.addEventListener("keyup", event => {

    if (
        event.code === "ControlLeft" ||
        event.code === "ControlRight"
    ) {
        toggleLights(false);
    }

});

// Prevent lights staying on when switching tabs
window.addEventListener("blur", () => {
    lightsOn = false;

    if (!camerasOpen) {
        updateOffice();
    }
});

// =====================================
// MOUSE CONTROLS
// =====================================

game.addEventListener("click", event => {

    const rect = game.getBoundingClientRect();

    const x =
        ((event.clientX - rect.left) / rect.width) * 100;

    const y =
        ((event.clientY - rect.top) / rect.height) * 100;

    // CAMERA TOGGLE BAR

    if (
        x >= 29.8 &&
        x <= 69.8 &&
        y >= 89.4 &&
        y <= 96.4
    ) {

        toggleCameras();
        return;
    }

    if (!camerasOpen) return;

    // LASER BUTTON

   // LASER AND SHOCK BUTTON

if (
    (currentCamera === 2 ||
     currentCamera === 5 ||
     currentCamera === 8) &&
    x >= 3.5 &&
    x <= 27 &&
    y >= 48.8 &&
    y <= 59.2
) {

    if (currentCamera === 2) {
        activateShock();
    } else {
        toggleLasers();
    }

    return;
}

    // CAMERA HITBOXES

    for (const cam of cameras) {

        const left = cam.x - cam.w / 2;
        const right = cam.x + cam.w / 2;

        const top = cam.y - cam.h / 2;
        const bottom = cam.y + cam.h / 2;

        if (
            x >= left &&
            x <= right &&
            y >= top &&
            y <= bottom
        ) {

            switchCamera(cam.id);
            return;
        }
    }
});

// =====================================
// DISABLE OLD BUTTON LAYERS
// =====================================

if (cameraButtons) {

    cameraButtons.style.display = "none";
    cameraButtons.style.pointerEvents = "none";
}

if (cameraToggle) {

    cameraToggle.style.pointerEvents = "none";
}

// =====================================
// PREVENT IMAGE DRAGGING
// =====================================

document.querySelectorAll("img").forEach(img => {

    img.addEventListener("dragstart", event => {
        event.preventDefault();
    });
});

// =====================================
// START GAME
// =====================================

updateOffice();

console.log("Cakewalk Practice Simulator loaded!");
console.log("Doors, lights and lasers ready!");

// =====================================
// POWER SYSTEM
// =====================================

// Starting power
let power = 100;

// Current usage
let usage = 1;

// UI elements
const powerText = document.getElementById("powerText");
const usageFill = document.getElementById("usageFill");

// =====================================
// CALCULATE USAGE
// =====================================

function calculateUsage() {

    usage = 1;

    // Cameras consume power
    if (camerasOpen) {
        usage += 1;
    }

    // Closed doors
    if (leftDoorClosed) {
        usage += 1;
    }

    if (rightDoorClosed) {
        usage += 1;
    }

    // Office lights
    if (lightsOn) {
        usage += 1;
    }

    // Lasers
    if (laser5Active) {
        usage += 1;
    }

    if (laser8Active) {
        usage += 1;
    }

    // Maximum 7 usage
    usage = Math.min(7, usage);

    updatePowerUI();
}

// =====================================
// UPDATE POWER DISPLAY
// =====================================

function updatePowerUI() {

    powerText.textContent =
        `Power: ${power.toFixed(1)}%`;

    const barWidth = (usage / 7) * 100;

    usageFill.style.width = barWidth + "%";

    // Usage colours
    if (usage <= 3) {
        usageFill.style.background = "#00e000";
    }

    else if (usage <= 5) {
        usageFill.style.background = "#ffff00";
    }

    else {
        usageFill.style.background = "#ff0000";
    }
}

// =====================================
// POWER DRAIN
// =====================================

let lastPowerUpdate = performance.now();

function updatePowerDrain(now) {

    const deltaTime = Math.min(
        (now - lastPowerUpdate) / 1000,
        0.25
    );

    lastPowerUpdate = now;

    // Don't drain power before starting,
    // after winning, or after dying.
    if (
    mainMenu.style.display !== "none" ||
    shiftComplete ||
    zombieDead ||
    shedDead ||
    felipeDead ||
    pizzaDead ||
    drakoDead ||
    laughDead
    || phantomDead
    || scamDead
    || despacitoDead
    || buildermanDead
    || phantomYouDead
    || acornDead
    || goldenRobloxDead
    || chillDinoDead
    || johnDoeDead
) {
        requestAnimationFrame(updatePowerDrain);
        return;
    }

    calculateUsage();

    const drainPerSecond = usage / 7;

    if (power > 0) {
        power -= drainPerSecond * deltaTime;
        power = Math.max(0, power);
    }

    updatePowerUI();

    requestAnimationFrame(updatePowerDrain);
}
// =====================================
// START POWER SYSTEM
// =====================================

calculateUsage();

requestAnimationFrame(updatePowerDrain);

// CAM 2 SHOCK

function activateShock() {
    if (!camerasOpen || currentCamera !== 2) return;

    // Remove previous flash
    document.querySelectorAll(".shock-effect").forEach(el => el.remove());

    const flash = document.createElement("div");
    flash.className = "shock-effect";

    game.appendChild(flash);

    flash.addEventListener("animationend", () => {
        flash.remove();
    });
}


// =====================================
// MAIN MENU
// =====================================

const playButton = document.getElementById("playButton");
const gameScreen = document.getElementById("game");

// Hide game initially
gameScreen.style.display = "none";

const nightMusic = document.getElementById("nightMusic");

nightMusic.volume = 0.5;

playButton.addEventListener("click", () => {

    mainMenu.style.display = "none";
    gameScreen.style.display = "block";

    nightMusic.currentTime = 0;

    nightMusic.play().catch(error => {
        console.error("Music playback failed:", error);
    });

    // Start night events
startNightEvents();
scheduleZombieSpawn();
scheduleShedletskySpawn();
scheduleFelipeSpawn();
schedulePizzaSpawn();
startDrakobloxxer();
scheduleLaughSpawn();
schedulePhantomSpawn();
startTixSystem();
scheduleScamSpawn();
startDespacito();
startBuilderman();
startPhantomYou();
//startAcornHair();
startGoldenRoblox();
//startChillDino();
//startJohnDoe();

    console.log("Cakewalk 8AM Practice started!");
});

// =====================================
// NIGHT EVENT SYSTEM
// =====================================

const heartSound = document.getElementById("heartSound");

const connectionSound =
    document.getElementById("connectionSound");

const completeSound =
    document.getElementById("completeSound");

const shiftCompleteScreen =
    document.getElementById("shiftCompleteScreen");

let shiftComplete = false;

let nightTimers = [];

// =====================================
// PLAY SOUND EFFECT
// =====================================

function playSound(sound) {

    sound.currentTime = 0;

    sound.play().catch(error => {
        console.error("Sound failed:", error);
    });
}

// =====================================
// START TIMED EVENTS
// =====================================

function startNightEvents() {

    shiftComplete = false;

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // 2:06 - HEART SOUND

    nightTimers.push(setTimeout(() => {

        if (shiftComplete) return;

        playSound(heartSound);

        console.log("2:06 - Heart sound!");

    }, 126000));


    // 2:20 - CONNECTION SOUND

    nightTimers.push(setTimeout(() => {

        if (shiftComplete) return;

        playSound(connectionSound);

        console.log("2:20 - Connection sound!");

    }, 140000));


    // 2:23 - SHIFT COMPLETE

    nightTimers.push(setTimeout(() => {

        completeShift();

    }, 143000));

}

// =====================================
// COMPLETE SHIFT
// =====================================

function completeShift() {

    if (shiftComplete) return;

    shiftComplete = true;

    // Stop Zombie mechanics
    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Stop night music

    nightMusic.pause();
    nightMusic.currentTime = 0;

    // Stop other sound effects

    heartSound.pause();
    connectionSound.pause();

    // Stop lights

    lightsOn = false;

    // Hide game

    gameScreen.style.display = "none";

    // Show completion screen

    shiftCompleteScreen.style.display = "flex";

    // Play completion sound

    playSound(completeSound);

    console.log("SHIFT COMPLETE!");
}

// =====================================
// CHARACTER 1: ZOMBIE
// =====================================

// ELEMENTS

const zombieImage =
    document.getElementById("zombieImage");

const zombieHitSound =
    document.getElementById("zombieHitSound");

const zombieDeathSound =
    document.getElementById("zombieDeathSound");

const zombieDeathScreen =
    document.getElementById("zombieDeathScreen");

// =====================================
// ZOMBIE STATE
// =====================================

let zombieActive = false;
let zombieDead = false;

let zombieSpawnTimer = null;
let zombieDeathTimer = null;

// =====================================
// ZOMBIE SPAWN SCHEDULER
// =====================================

function scheduleZombieSpawn() {

    if (zombieDead || shiftComplete) return;

    clearTimeout(zombieSpawnTimer);

    // Random delay: 6-8 seconds

    const spawnDelay =
        6000 + Math.random() * 2000;

    zombieSpawnTimer = setTimeout(() => {

        spawnZombie();

    }, spawnDelay);
}

// =====================================
// SPAWN ZOMBIE
// =====================================

function spawnZombie() {

    if (zombieDead || shiftComplete) return;

    if (zombieActive) return;

    zombieActive = true;

    console.log("ZOMBIE SPAWNED!");

    updateZombieVisibility();

    // 5 seconds to click him

    zombieDeathTimer = setTimeout(() => {

        if (zombieActive) {
            zombieKillPlayer();
            
        }

    }, 5000);
}

// =====================================
// UPDATE ZOMBIE VISIBILITY
// =====================================

function updateZombieVisibility() {

    if (
        zombieActive &&
        camerasOpen &&
        currentCamera === 4 &&
        !zombieDead &&
        !shiftComplete
    ) {

        zombieImage.style.display = "block";

    } else {

        zombieImage.style.display = "none";

    }
}

// =====================================
// CLICK ZOMBIE
// =====================================

function hitZombie() {

    if (!zombieActive) return;

    if (!camerasOpen || currentCamera !== 4) return;

    if (zombieDead || shiftComplete) return;

    zombieActive = false;

    // Cancel death timer

    clearTimeout(zombieDeathTimer);
    zombieDeathTimer = null;

    // Hide zombie

    zombieImage.style.display = "none";

    // Play hit sound

    zombieHitSound.currentTime = 0;

    zombieHitSound.play().catch(console.error);

    console.log("ZOMBIE HIT!");

    // Schedule next spawn

    scheduleZombieSpawn();
}

// =====================================
// ZOMBIE KILLS PLAYER
// =====================================

function zombieKillPlayer() {

    if (zombieDead || !zombieActive || shiftComplete) {
        return;
    }

    zombieDead = true;
    zombieActive = false;
    stopPizzaGuy();
    stopShedletsky();
stopFelipe();
stopDrakobloxxer();
stopLaughability();
stopPhantom();
stopScambot();
stopDespacito();
stopBuilderman();
stopPhantomYou();
stopAcornHair();
stopGoldenRoblox();
stopChillDino();
stopJohnDoe();

    // Cancel zombie timers

    clearTimeout(zombieSpawnTimer);
    clearTimeout(zombieDeathTimer);

    zombieImage.style.display = "none";

    // Stop music

    nightMusic.pause();

    // Stop other audio

    heartSound.pause();
    connectionSound.pause();

    // Cancel timed night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    zombieDeathScreen.style.display = "flex";

    // Play death sound

    zombieDeathSound.currentTime = 0;

    zombieDeathSound.play().catch(console.error);

    console.log("YOU DIED TO ZOMBIE!");
}

// =====================================
// STOP ZOMBIE
// =====================================

function stopZombie() {

    clearTimeout(zombieSpawnTimer);
    clearTimeout(zombieDeathTimer);

    zombieSpawnTimer = null;
    zombieDeathTimer = null;

    zombieActive = false;

    zombieImage.style.display = "none";
}

// =====================================
// ZOMBIE MOUSE INTERACTION
// =====================================

zombieImage.addEventListener("click", event => {

    event.preventDefault();

    // Prevent the click from switching cameras

    event.stopPropagation();

    hitZombie();

});

// =====================================
// KEEP VISIBILITY UPDATED
// =====================================

// Check whether the player is viewing CAM 4

function zombieVisibilityLoop() {

    updateZombieVisibility();

    requestAnimationFrame(zombieVisibilityLoop);
}

zombieVisibilityLoop();

console.log("ZOMBIE CHARACTER LOADED!");

// =====================================
// CHARACTER 2: SHEDLETSKY
// =====================================

// ELEMENTS

const shedletskyImage =
    document.getElementById("shedletskyImage");

const shedletskyHitSound =
    document.getElementById("shedletskyHitSound");

const shedletskyDeathSound =
    document.getElementById("shedletskyDeathSound");

const shedletskyDeathScreen =
    document.getElementById("shedletskyDeathScreen");

// =====================================
// STATE
// =====================================

let shedActive = false;
let shedDead = false;

let shedCamera = 3;

let shedSpawnTimer = null;
let shedDeathTimer = null;

// =====================================
// SCHEDULE SPAWN
// =====================================

function scheduleShedletskySpawn() {

    if (shedDead || zombieDead || shiftComplete) return;

    clearTimeout(shedSpawnTimer);

    const delay = 6000 + Math.random() * 2000;

    shedSpawnTimer = setTimeout(() => {

        spawnShedletsky();

    }, delay);
}

// =====================================
// SPAWN SHEDLETSKY
// =====================================

function spawnShedletsky() {

    if (
        shedActive ||
        shedDead ||
        zombieDead ||
        shiftComplete
    ) return;

    shedActive = true;

    // Randomly choose CAM 3 or CAM 6

    shedCamera = Math.random() < 0.5 ? 3 : 6;

    shedletskyImage.src =
        `characters/shedletsky/cam${shedCamera}.png`;

    // Apply correct crop

    shedletskyImage.classList.remove("cam3", "cam6");

    shedletskyImage.classList.add(`cam${shedCamera}`);

    console.log("SHEDLETSKY SPAWNED ON CAM", shedCamera);

    updateShedletskyVisibility();

    // 6-second death timer

    shedDeathTimer = setTimeout(() => {

        if (shedActive) {
            shedletskyKillPlayer();
        }

    }, 6000);
}

// =====================================
// UPDATE VISIBILITY
// =====================================

function updateShedletskyVisibility() {

    if (
        shedActive &&
        camerasOpen &&
        currentCamera === shedCamera &&
        !shedDead &&
        !zombieDead &&
        !shiftComplete
    ) {

        shedletskyImage.style.display = "block";

    } else {

        shedletskyImage.style.display = "none";

    }
}

// =====================================
// CLICK SHEDLETSKY
// =====================================

function hitShedletsky() {

    if (!shedActive) return;

    if (!camerasOpen || currentCamera !== shedCamera) {
        return;
    }

    if (shedDead || zombieDead || shiftComplete) return;

    shedActive = false;

    // Cancel death timer

    clearTimeout(shedDeathTimer);
    shedDeathTimer = null;

    // Hide character

    shedletskyImage.style.display = "none";

    // Play hit sound

    shedletskyHitSound.currentTime = 0;

    shedletskyHitSound.play().catch(console.error);

    console.log("SHEDLETSKY HIT!");

    // Schedule next spawn

    scheduleShedletskySpawn();
}

// =====================================
// SHEDLETSKY KILLS PLAYER
// =====================================

function shedletskyKillPlayer() {

    if (
        shedDead ||
        zombieDead ||
        !shedActive ||
        shiftComplete
    ) return;

    shedDead = true;
    shedActive = false;
    stopFelipe();
    stopZombie();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Stop Shedletsky

    stopShedletsky();

    // Stop Zombie too

    stopZombie();

    // Stop night timers

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop music

    nightMusic.pause();

    // Stop other sounds

    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    shedletskyDeathScreen.style.display = "flex";

    // Play death sound

    shedletskyDeathSound.currentTime = 0;

    shedletskyDeathSound.play().catch(console.error);

    console.log("YOU DIED TO SHEDLETSKY!");
}

// =====================================
// STOP SHEDLETSKY
// =====================================

function stopShedletsky() {

    clearTimeout(shedSpawnTimer);
    clearTimeout(shedDeathTimer);

    shedSpawnTimer = null;
    shedDeathTimer = null;

    shedActive = false;

    shedletskyImage.style.display = "none";
}

// =====================================
// MOUSE INTERACTION
// =====================================

shedletskyImage.addEventListener("click", event => {

    event.preventDefault();
    event.stopPropagation();

    hitShedletsky();

});

// =====================================
// VISIBILITY LOOP
// =====================================

function shedletskyVisibilityLoop() {

    updateShedletskyVisibility();

    requestAnimationFrame(shedletskyVisibilityLoop);
}

shedletskyVisibilityLoop();

console.log("SHEDLETSKY CHARACTER LOADED!");

// =====================================
// CHARACTER 3: FELIPE
// =====================================

// ELEMENTS

const felipeImage =
    document.getElementById("felipeImage");

const felipeHead =
    document.getElementById("felipeHead");

const felipeHitSound =
    document.getElementById("felipeHitSound");

const felipeDeathSound =
    document.getElementById("felipeDeathSound");

const felipeDeathScreen =
    document.getElementById("felipeDeathScreen");

// =====================================
// FELIPE STATE
// =====================================

let felipeActive = false;
let felipeDead = false;

let felipeCamera = 2;

let felipeSpawnTimer = null;
let felipeDeathTimer = null;

// =====================================
// SCHEDULE FELIPE SPAWN
// =====================================

function scheduleFelipeSpawn() {

    if (
        felipeDead ||
        zombieDead ||
        shedDead ||
        shiftComplete
    ) return;

    clearTimeout(felipeSpawnTimer);

    // Random 7-9 second spawn delay

    const delay =
        7000 + Math.random() * 2000;

    felipeSpawnTimer = setTimeout(() => {

        spawnFelipe();

    }, delay);
}

// =====================================
// SPAWN FELIPE
// =====================================

function spawnFelipe() {

    if (
        felipeActive ||
        felipeDead ||
        zombieDead ||
        shedDead ||
        shiftComplete
    ) return;

    felipeActive = true;

    // Randomly choose CAM 3 or CAM 7

    felipeCamera =
        Math.random() < 0.5 ? 2 : 7;

    // Load appropriate image

    felipeImage.src =
        `characters/felipe/cam${felipeCamera}.png`;

    // Apply camera crop

    felipeImage.classList.remove("cam2", "cam7");

    felipeImage.classList.add(
        `cam${felipeCamera}`
    );

    // Show warning head

    felipeHead.style.display = "block";

    console.log(
        "FELIPE SPAWNED ON CAM",
        felipeCamera
    );

    updateFelipeVisibility();

    // 7 seconds until death

    felipeDeathTimer = setTimeout(() => {

        if (felipeActive) {
            felipeKillPlayer();
        }

    }, 7000);
}

// =====================================
// UPDATE FELIPE VISIBILITY
// =====================================

function updateFelipeVisibility() {

    // Warning head appears whenever active

    if (
        felipeActive &&
        !felipeDead &&
        !zombieDead &&
        !shedDead &&
        !shiftComplete
    ) {

        felipeHead.style.display = "block";

    } else {

        felipeHead.style.display = "none";

    }

    // Actual Felipe appears only on his camera

    if (
        felipeActive &&
        camerasOpen &&
        currentCamera === felipeCamera &&
        !felipeDead &&
        !zombieDead &&
        !shedDead &&
        !shiftComplete
    ) {

        felipeImage.style.display = "block";

    } else {

        felipeImage.style.display = "none";

    }
}

// =====================================
// CLICK FELIPE
// =====================================

function hitFelipe() {

    if (!felipeActive) return;

    if (
        !camerasOpen ||
        currentCamera !== felipeCamera
    ) return;

    if (
        felipeDead ||
        zombieDead ||
        shedDead ||
        shiftComplete
    ) return;

    felipeActive = false;

    // Cancel death timer

    clearTimeout(felipeDeathTimer);
    felipeDeathTimer = null;

    // Hide Felipe and warning head

    felipeImage.style.display = "none";
    felipeHead.style.display = "none";

    // Play hit sound

    felipeHitSound.currentTime = 0;

    felipeHitSound.play().catch(console.error);

    console.log("FELIPE HIT!");

    // Schedule next spawn

    scheduleFelipeSpawn();
}

// =====================================
// FELIPE KILLS PLAYER
// =====================================

function felipeKillPlayer() {

    if (
        felipeDead ||
        zombieDead ||
        shedDead ||
        !felipeActive ||
        shiftComplete
    ) return;

    felipeDead = true;
    felipeActive = false;

    // Stop all three characters

    stopFelipe();
    stopZombie();
    stopShedletsky();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop background music

    nightMusic.pause();

    // Stop other audio

    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    felipeDeathScreen.style.display = "flex";

    // Death sound

    felipeDeathSound.currentTime = 0;

    felipeDeathSound.play().catch(console.error);

    console.log("YOU DIED TO FELIPE!");
}

// =====================================
// STOP FELIPE
// =====================================

function stopFelipe() {

    clearTimeout(felipeSpawnTimer);
    clearTimeout(felipeDeathTimer);

    felipeSpawnTimer = null;
    felipeDeathTimer = null;

    felipeActive = false;

    felipeImage.style.display = "none";
    felipeHead.style.display = "none";
}

// =====================================
// FELIPE CLICK INTERACTION
// =====================================

felipeImage.addEventListener("click", event => {

    event.preventDefault();

    // Prevent camera switching

    event.stopPropagation();

    hitFelipe();

});

// =====================================
// VISIBILITY LOOP
// =====================================

function felipeVisibilityLoop() {

    updateFelipeVisibility();

    requestAnimationFrame(felipeVisibilityLoop);
}

felipeVisibilityLoop();

console.log("FELIPE CHARACTER LOADED!");

// =====================================
// CHARACTER 4: PIZZA GUY
// =====================================

// ELEMENTS

const pizzaGuyImage =
    document.getElementById("pizzaGuyImage");

const pizzaSpeechBubble =
    document.getElementById("pizzaSpeechBubble");

const pizzaRequestedColour =
    document.getElementById("pizzaRequestedColour");

const pizzaOrderPanel =
    document.getElementById("pizzaOrderPanel");

const pizzaOrderSound =
    document.getElementById("pizzaOrderSound");

const pizzaDeathSound =
    document.getElementById("pizzaDeathSound");

const pizzaDeathScreen =
    document.getElementById("pizzaDeathScreen");

// =====================================
// STATE
// =====================================

let pizzaActive = false;
let pizzaDead = false;

let pizzaColour = "";

let pizzaSpawnTimer = null;
let pizzaDeathTimer = null;

const pizzaColours = [
    "blue",
    "red",
    "green",
    "yellow"
];

// =====================================
// SCHEDULE SPAWN
// =====================================

function schedulePizzaSpawn() {

    if (
        pizzaDead ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        shiftComplete
    ) return;

    clearTimeout(pizzaSpawnTimer);

    // Spawn every 5-6 seconds

    const delay =
        5000 + Math.random() * 1000;

    pizzaSpawnTimer = setTimeout(() => {

        spawnPizzaGuy();

    }, delay);
}

// =====================================
// SPAWN PIZZA GUY
// =====================================

function spawnPizzaGuy() {

    if (
        pizzaActive ||
        pizzaDead ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        shiftComplete
    ) return;

    pizzaActive = true;

    // Choose random order

    pizzaColour = pizzaColours[
        Math.floor(Math.random() * pizzaColours.length)
    ];

    // Display requested colour

    // Remove colour text
pizzaRequestedColour.textContent = "";

// Make the entire speech bubble the order colour
const pizzaBubbleColours = {
    blue: "#0066ff",
    red: "#ff0000",
    green: "#00ff00",
    yellow: "#ffff00"
};

pizzaSpeechBubble.style.backgroundColor =
    pizzaBubbleColours[pizzaColour];

    console.log(
        "PIZZA GUY SPAWNED! ORDER:",
        pizzaColour
    );

    updatePizzaVisibility();

    // 5 seconds until death

    pizzaDeathTimer = setTimeout(() => {

        if (pizzaActive) {
            pizzaGuyKillPlayer();
        }

    }, 5000);
}

// =====================================
// UPDATE VISIBILITY
// =====================================

function updatePizzaVisibility() {

    const visible =
        pizzaActive &&
        camerasOpen &&
        currentCamera === 1 &&
        !pizzaDead &&
        !zombieDead &&
        !shedDead &&
        !felipeDead &&
        !shiftComplete;

    pizzaGuyImage.style.display =
        visible ? "block" : "none";

    pizzaSpeechBubble.style.display =
        visible ? "flex" : "none";

    pizzaOrderPanel.style.display =
        visible ? "flex" : "none";
}

// =====================================
// TAKE ORDER
// =====================================

function takePizzaOrder(selectedColour) {

    if (!pizzaActive) return;

    if (!camerasOpen || currentCamera !== 1) {
        return;
    }

    if (
        pizzaDead ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        shiftComplete
    ) return;

    /// Wrong colour = instant death

if (selectedColour !== pizzaColour) {

    console.log(
        "WRONG PIZZA ORDER:",
        selectedColour
    );

    pizzaGuyKillPlayer();
    return;
}

    // Correct colour

    pizzaActive = false;

    clearTimeout(pizzaDeathTimer);
    pizzaDeathTimer = null;

    updatePizzaVisibility();

    // Play order sound

    pizzaOrderSound.currentTime = 0;

    pizzaOrderSound.play().catch(console.error);

    console.log("PIZZA ORDER COMPLETE!");

    // Schedule next spawn

    schedulePizzaSpawn();
}

// =====================================
// PIZZA GUY KILLS PLAYER
// =====================================

function pizzaGuyKillPlayer() {

    if (
        pizzaDead ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        !pizzaActive ||
        shiftComplete
    ) return;

    pizzaDead = true;

    // Stop every character

    stopPizzaGuy();
    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop audio

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    pizzaDeathScreen.style.display = "flex";

    // Play death SFX

    pizzaDeathSound.currentTime = 0;

    pizzaDeathSound.play().catch(console.error);

    console.log("YOU DIED TO PIZZA GUY!");
}

// =====================================
// STOP PIZZA GUY
// =====================================

function stopPizzaGuy() {

    clearTimeout(pizzaSpawnTimer);
    clearTimeout(pizzaDeathTimer);

    pizzaSpawnTimer = null;
    pizzaDeathTimer = null;

    pizzaActive = false;

    updatePizzaVisibility();
}

// =====================================
// BUTTON CLICKS
// =====================================

document.querySelectorAll(
    ".pizzaOrderButton"
).forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        // Prevent clicks changing cameras

        event.stopPropagation();

        const colour =
            button.dataset.colour;

        takePizzaOrder(colour);
    });

});

// Stop clicks on panel background
// from reaching the camera controls.

pizzaOrderPanel.addEventListener("click", event => {
    event.stopPropagation();
});

// =====================================
// VISIBILITY LOOP
// =====================================

function pizzaVisibilityLoop() {

    updatePizzaVisibility();

    requestAnimationFrame(pizzaVisibilityLoop);
}

pizzaVisibilityLoop();

console.log("PIZZA GUY CHARACTER LOADED!");

// =====================================
// CHARACTER 5: DRAKOBLOXXER
// =====================================

// ELEMENTS

const drakoRefresh =
    document.getElementById("drakoRefresh");

    const drakoTimer =
    document.getElementById("drakoTimer");

const drakoRefreshSound =
    document.getElementById("drakoRefreshSound");

const drakoDeathSound =
    document.getElementById("drakoDeathSound");

const drakoDeathScreen =
    document.getElementById("drakoDeathScreen");

// =====================================
// STATE
// =====================================

let drakoRunning = false;

let drakoNightStart = 0;
let drakoLastRefresh = 0;

let drakoTimeLimit = 3.5;
let drakoRemaining = 3.5;

let drakoInterval = null;

// =====================================
// CALCULATE TIMER SPEED
// =====================================

function getDrakoTimeLimit(nightSeconds) {

    if (nightSeconds >= 125) {
        return 1.5;
    }

    if (nightSeconds >= 100) {
        return 2.0;
    }

    if (nightSeconds >= 70) {
        return 2.5;
    }

    if (nightSeconds >= 35) {
        return 3.0;
    }

    return 3.5;
}

// =====================================
// START DRAKOBLOXXER
// =====================================

function startDrakobloxxer() {

    clearInterval(drakoInterval);

    drakoDead = false;
    drakoRunning = true;

    drakoNightStart = performance.now();

    drakoLastRefresh = drakoNightStart;

    drakoTimeLimit = 3.5;
    drakoRemaining = 3.5;

    drakoRefresh.src =
        "characters/drakobloxxer/not_ready.png";

    drakoRefresh.style.display = "none";
drakoTimer.style.display = "none";

    // Update every 25 milliseconds

    drakoInterval = setInterval(updateDrakobloxxer, 25);

    console.log("DRAKOBLOXXER STARTED!");
}

// =====================================
// UPDATE DRAKOBLOXXER
// =====================================

function updateDrakobloxxer() {

    if (!drakoRunning || drakoDead || shiftComplete) {
        return;
    }

    const now = performance.now();

    // Time elapsed since night started

    const nightSeconds =
        (now - drakoNightStart) / 1000;

    // Adjust maximum timer as night progresses

    const newLimit =
        getDrakoTimeLimit(nightSeconds);

    if (newLimit !== drakoTimeLimit) {

        drakoTimeLimit = newLimit;

        console.log(
            "DRAKOBLOXXER TIMER DECREASED TO",
            drakoTimeLimit
        );
    }

    // Time since last refresh

    const elapsed =
        (now - drakoLastRefresh) / 1000;

    drakoRemaining =
        Math.max(0, drakoTimeLimit - elapsed);

        // Update timer text (one decimal)
drakoTimer.textContent = drakoRemaining.toFixed(1);

// Only show while cameras are open
const showDrako = camerasOpen && drakoRunning;

drakoRefresh.style.display =
    showDrako ? "block" : "none";

drakoTimer.style.display =
    showDrako ? "block" : "none";

    // Update button appearance

    if (drakoRemaining <= 0) {

        drakoRefresh.src =
            "characters/drakobloxxer/ready.png";

    } else {

        drakoRefresh.src =
            "characters/drakobloxxer/not_ready.png";
    }
}

// =====================================
// REFRESH DRAKOBLOXXER
// =====================================

function refreshDrakobloxxer() {

    if (!drakoRunning || drakoDead || shiftComplete) {
        return;
    }

    // Recalculate immediately for accuracy

    updateDrakobloxxer();

    // Refreshing early = death

    if (drakoRemaining > 0) {

        console.log("DRAKOBLOXXER EARLY REFRESH!");

        drakobloxxerKillPlayer();
        return;
    }

    // Successful refresh

    drakoLastRefresh = performance.now();

    drakoRemaining = drakoTimeLimit;

    drakoRefresh.src =
        "characters/drakobloxxer/not_ready.png";

    drakoRefreshSound.currentTime = 0;

    drakoRefreshSound.play().catch(console.error);

    console.log("DRAKOBLOXXER REFRESH SUCCESS!");
}

// =====================================
// CAMERA SWITCH CHECK
// =====================================

function drakoCheckCameraSwitch() {

    if (!drakoRunning || drakoDead || shiftComplete) {
        return true;
    }

    // Get current timer value

    updateDrakobloxxer();

    // Switching cameras while expired kills you

    if (drakoRemaining <= 0) {

        console.log("DRAKOBLOXXER CAMERA SWITCH DEATH!");

        drakobloxxerKillPlayer();

        return false;
    }

    return true;
}

// =====================================
// DRAKOBLOXXER DEATH
// =====================================

function drakobloxxerKillPlayer() {

    if (
        drakoDead ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        shiftComplete
    ) return;

    drakoDead = true;

    stopDrakobloxxer();

    // Stop other characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop music and SFX

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Display death screen

    drakoDeathScreen.style.display = "flex";

    // Play death sound

    drakoDeathSound.currentTime = 0;

    drakoDeathSound.play().catch(console.error);

    console.log("YOU DIED TO DRAKOBLOXXER!");
}

// =====================================
// STOP DRAKOBLOXXER
// =====================================

function stopDrakobloxxer() {

    drakoRunning = false;

    clearInterval(drakoInterval);
    drakoInterval = null;

    drakoRefresh.style.display = "none";

    drakoTimer.style.display = "none";
}

// =====================================
// REFRESH BUTTON CLICK
// =====================================

drakoRefresh.addEventListener("click", event => {

    event.preventDefault();
    event.stopPropagation();

    refreshDrakobloxxer();

});

console.log("DRAKOBLOXXER CHARACTER LOADED!");

// =====================================
// CHARACTER 6: LAUGHABILITY
// =====================================

// ELEMENTS

const laughBalloon =
    document.getElementById("laughBalloon");

const laughPopSound =
    document.getElementById("laughPopSound");

const laughDeathSound =
    document.getElementById("laughDeathSound");

const laughDeathScreen =
    document.getElementById("laughDeathScreen");

// =====================================
// STATE
// =====================================

let laughActive = false;

let laughSide = "left";

let laughSpawnTimer = null;
let laughDeathTimer = null;

// =====================================
// SCHEDULE SPAWN
// =====================================

function scheduleLaughSpawn() {

    if (
        laughDead ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        shiftComplete
    ) return;

    clearTimeout(laughSpawnTimer);

    // Random 4-5 second delay

    const delay =
        4000 + Math.random() * 1000;

    laughSpawnTimer = setTimeout(() => {

        spawnLaughability();

    }, delay);
}

// =====================================
// SPAWN LAUGHABILITY
// =====================================

function spawnLaughability() {

    if (
        laughActive ||
        laughDead ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        shiftComplete
    ) return;

    laughActive = true;

    // Randomly choose left or right

    laughSide =
        Math.random() < 0.5 ? "left" : "right";

    // Choose correct screenshot

    laughBalloon.src =
        `characters/laughability/${laughSide}.png`;

    // Apply correct crop

    laughBalloon.classList.remove(
        "left",
        "right"
    );

    laughBalloon.classList.add(laughSide);

    console.log(
        "LAUGHABILITY SPAWNED:",
        laughSide.toUpperCase()
    );

    updateLaughVisibility();

    // 3 seconds until death

    laughDeathTimer = setTimeout(() => {

        if (laughActive) {
            laughabilityKillPlayer();
        }

    }, 3000);
}

// =====================================
// UPDATE VISIBILITY
// =====================================

function updateLaughVisibility() {

    const visible =
        laughActive &&
        !camerasOpen &&
        !laughDead &&
        !zombieDead &&
        !shedDead &&
        !felipeDead &&
        !pizzaDead &&
        !drakoDead &&
        !shiftComplete;

    laughBalloon.style.display =
        visible ? "block" : "none";
}

// =====================================
// CLICK BALLOON
// =====================================

function popLaughability() {

    if (!laughActive) return;

    // Must be in office

    if (camerasOpen) return;

    if (
        laughDead ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        shiftComplete
    ) return;

    laughActive = false;

    // Laughability rewards 1 Tix
    addTix(1);

    // Cancel death timer

    clearTimeout(laughDeathTimer);
    laughDeathTimer = null;

    // Hide balloon

    laughBalloon.style.display = "none";

    // Play pop sound

    laughPopSound.currentTime = 0;

    laughPopSound.play().catch(console.error);

    console.log("LAUGHABILITY POPPED!");

    // Schedule next spawn

    scheduleLaughSpawn();
}

// =====================================
// LAUGHABILITY KILLS PLAYER
// =====================================

function laughabilityKillPlayer() {

    if (
        laughDead ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        !laughActive ||
        shiftComplete
    ) return;

    laughDead = true;

    // Stop Laughability

    stopLaughability();

    // Stop other characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop music

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    laughDeathScreen.style.display = "flex";

    // Play death sound

    laughDeathSound.currentTime = 0;

    laughDeathSound.play().catch(console.error);

    console.log("YOU DIED TO LAUGHABILITY!");
}

// =====================================
// STOP LAUGHABILITY
// =====================================

function stopLaughability() {

    clearTimeout(laughSpawnTimer);
    clearTimeout(laughDeathTimer);

    laughSpawnTimer = null;
    laughDeathTimer = null;

    laughActive = false;

    laughBalloon.style.display = "none";
}

// =====================================
// BALLOON CLICK
// =====================================

laughBalloon.addEventListener("click", event => {

    event.preventDefault();

    // Prevent the click reaching office controls

    event.stopPropagation();

    popLaughability();

});

// =====================================
// VISIBILITY LOOP
// =====================================

function laughVisibilityLoop() {

    updateLaughVisibility();

    requestAnimationFrame(laughVisibilityLoop);
}

laughVisibilityLoop();

console.log("LAUGHABILITY CHARACTER LOADED!");

// =====================================
// CHARACTER 7: PHANTOMS
// =====================================

// ELEMENTS

const phantomImage =
    document.getElementById("phantomImage");

const phantomDeathSound =
    document.getElementById("phantomDeathSound");

const phantomDeathScreen =
    document.getElementById("phantomDeathScreen");

// =====================================
// STATE
// =====================================

let phantomActive = false;

let phantomSpawnTimer = null;
let phantomDeathTimer = null;

const phantomRedCameras = [2, 3, 5, 8];

// =====================================
// CHECK IF GAME HAS ENDED
// =====================================

function phantomGameEnded() {

    return (
        shiftComplete ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        laughDead ||
        phantomDead
    );
}

// =====================================
// SCHEDULE SPAWN
// =====================================

function schedulePhantomSpawn() {

    if (phantomGameEnded()) return;

    clearTimeout(phantomSpawnTimer);

    // Random 5-7 seconds

    const delay =
        5000 + Math.random() * 2000;

    phantomSpawnTimer = setTimeout(() => {

        spawnPhantom();

    }, delay);
}

// =====================================
// SPAWN PHANTOM
// =====================================

function spawnPhantom() {

    if (phantomActive || phantomGameEnded()) return;

    phantomActive = true;

    console.log("PHANTOM SPAWNED!");

    updatePhantomVisibility();

    // 3 seconds until death

    phantomDeathTimer = setTimeout(() => {

        if (phantomActive && !phantomGameEnded()) {
            phantomKillPlayer();
        }

    }, 3000);
}

// =====================================
// UPDATE VISIBILITY
// =====================================

function updatePhantomVisibility() {

    const visible =
        phantomActive &&
        camerasOpen &&
        phantomRedCameras.includes(currentCamera) &&
        !phantomGameEnded();

    phantomImage.style.display =
        visible ? "block" : "none";
}

// =====================================
// DEAL WITH PHANTOM
// =====================================

function dealWithPhantom() {

    if (!phantomActive || phantomGameEnded()) return;

    if (!camerasOpen || currentCamera !== 9) return;

    phantomActive = false;

    // Cancel death timer

    clearTimeout(phantomDeathTimer);
    phantomDeathTimer = null;

    // Hide phantom

    phantomImage.style.display = "none";

    console.log("PHANTOM DEALT WITH!");

    // Schedule next spawn

    schedulePhantomSpawn();
}

// =====================================
// PHANTOM KILLS PLAYER
// =====================================

function phantomKillPlayer() {

    if (!phantomActive || phantomGameEnded()) return;

    phantomDead = true;

    // Stop Phantom

    stopPhantom();

    // Stop other characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop audio

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    phantomDeathScreen.style.display = "flex";

    // Play death sound

    phantomDeathSound.currentTime = 0;

    phantomDeathSound.play().catch(console.error);

    console.log("YOU DIED TO PHANTOMS!");
}

// =====================================
// STOP PHANTOM
// =====================================

function stopPhantom() {

    clearTimeout(phantomSpawnTimer);
    clearTimeout(phantomDeathTimer);

    phantomSpawnTimer = null;
    phantomDeathTimer = null;

    phantomActive = false;

    phantomImage.style.display = "none";
}

// =====================================
// VISIBILITY LOOP
// =====================================

function phantomVisibilityLoop() {

    updatePhantomVisibility();

    requestAnimationFrame(phantomVisibilityLoop);
}

phantomVisibilityLoop();

console.log("PHANTOM CHARACTER LOADED!");


// =====================================
// RETRY SYSTEM
// =====================================

document.querySelectorAll(".retryButton").forEach(button => {

    button.addEventListener("click", () => {

        // Reload the game and return to main menu
        window.location.reload();

    });

});

// =====================================
// CHARACTER 8: SCAMBOT + TIX
// =====================================

// ELEMENTS

const scambotImage =
    document.getElementById("scambotImage");

const scambotPayButton =
    document.getElementById("scambotPayButton");

const scambotPaidSound =
    document.getElementById("scambotPaidSound");

const scambotDeathSound =
    document.getElementById("scambotDeathSound");

const scambotDeathScreen =
    document.getElementById("scambotDeathScreen");

const tixCounter =
    document.getElementById("tixCounter");

const tixAmount =
    document.getElementById("tixAmount");

const cameraTicket =
    document.getElementById("cameraTicket");


// =====================================
// TIX STATE
// =====================================

let tix = 25;

// Store each camera's ticket separately
let cameraTickets = {};


// =====================================
// SCAMBOT STATE
// =====================================

let scamActive = false;

let scamSpawnTimer = null;
let scamDeathTimer = null;


// =====================================
// CHECK GAME STATE
// =====================================

function scamGameEnded() {

    return (
        shiftComplete ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        laughDead ||
        phantomDead ||
        scamDead
    );
}


// =====================================
// UPDATE TIX DISPLAY
// =====================================

function updateTixDisplay() {

    tixAmount.textContent = tix;
}


// =====================================
// ADD TIX
// =====================================

function addTix(amount) {

    if (scamGameEnded()) return;

    tix += amount;

    updateTixDisplay();

    console.log("TIX:", tix);
}


// =====================================
// SPEND TIX
// =====================================

function spendTix(amount) {

    if (tix < amount) {
        return false;
    }

    tix -= amount;

    updateTixDisplay();

    return true;
}


// =====================================
// SPAWN CAMERA TICKET
// =====================================

function spawnCameraTicket(forceNew = false) {

    if (scamGameEnded() || !camerasOpen) return;

    // Create a new ticket only when:
    // 1. Switching to a different camera
    // 2. Visiting a camera for the first time

    if (forceNew || !cameraTickets[currentCamera]) {

        cameraTickets[currentCamera] = {
            x: 35 + Math.random() * 25,
            y: 30 + Math.random() * 40,
            collected: false
        };

        console.log("NEW TICKET ON CAM", currentCamera);
    }

    updateCameraTicket();
}

// =====================================
// UPDATE CAMERA TICKET
// =====================================

function updateCameraTicket() {

    const ticket = cameraTickets[currentCamera];

    const visible =
        camerasOpen &&
        ticket &&
        !ticket.collected &&
        !scamGameEnded();

    if (visible) {

        cameraTicket.style.left = ticket.x + "%";
        cameraTicket.style.top = ticket.y + "%";

        cameraTicket.style.display = "flex";

    } else {

        cameraTicket.style.display = "none";
    }

    // Tix counter only visible in cameras

    tixCounter.style.display =
        camerasOpen && !scamGameEnded()
            ? "block"
            : "none";
}


// =====================================
// COLLECT TICKET
// =====================================

function collectCameraTicket() {

    if (!camerasOpen || scamGameEnded()) return;

    const ticket = cameraTickets[currentCamera];

    if (!ticket || ticket.collected) return;

    // Permanently collect this camera's ticket

    ticket.collected = true;

    cameraTicket.style.display = "none";

    addTix(1);

    console.log(
        "TICKET COLLECTED FROM CAM",
        currentCamera
    );
}

// =====================================
// TIX COLLECTION - PC + MOBILE
// =====================================

// PC: Hover to collect
cameraTicket.addEventListener("pointerenter", event => {

    if (event.pointerType === "mouse") {
        collectCameraTicket();
    }

});

// Mobile: Tap to collect
cameraTicket.addEventListener("pointerdown", event => {

    if (event.pointerType === "touch" ||
        event.pointerType === "pen") {

        event.preventDefault();
        event.stopPropagation();

        collectCameraTicket();
    }

});

// Prevent taps from switching cameras
cameraTicket.addEventListener("click", event => {

    event.preventDefault();
    event.stopPropagation();

});




// =====================================
// SCHEDULE SCAMBOT SPAWN
// =====================================

function scheduleScamSpawn() {

    if (scamGameEnded()) return;

    clearTimeout(scamSpawnTimer);

    // Random 7-9 second delay

    const delay =
        7000 + Math.random() * 2000;

    scamSpawnTimer = setTimeout(() => {

        spawnScambot();

    }, delay);
}


// =====================================
// SPAWN SCAMBOT
// =====================================

function spawnScambot() {

    if (scamActive || scamGameEnded()) return;

    scamActive = true;

    console.log("SCAMBOT SPAWNED!");

    updateScambotVisibility();

    // 4 seconds until death

    scamDeathTimer = setTimeout(() => {

        if (scamActive && !scamGameEnded()) {
            scambotKillPlayer();
        }

    }, 4000);
}


// =====================================
// UPDATE SCAMBOT VISIBILITY
// =====================================

function updateScambotVisibility() {

    const visible =
        scamActive &&
        !camerasOpen &&
        !scamGameEnded();

    scambotImage.style.display =
        visible ? "block" : "none";

    scambotPayButton.style.display =
        visible ? "block" : "none";
}


// =====================================
// PAY SCAMBOT
// =====================================

function payScambot() {

    if (!scamActive || scamGameEnded()) return;

    // Can only pay in office

    if (camerasOpen) return;

    // Not enough Tix

    if (!spendTix(5)) {

        console.log("NOT ENOUGH TIX!");

        return;
    }

    // Successful payment

    scamActive = false;

    clearTimeout(scamDeathTimer);
    scamDeathTimer = null;

    updateScambotVisibility();

    // Play paid sound

    scambotPaidSound.currentTime = 0;

    scambotPaidSound.play().catch(console.error);

    console.log("SCAMBOT PAID!");

    // Schedule next appearance

    scheduleScamSpawn();
}


// =====================================
// SCAMBOT DEATH
// =====================================

function scambotKillPlayer() {

    if (!scamActive || scamGameEnded()) return;

    scamDead = true;

    stopScambot();

    // Stop other characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop music

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    scambotDeathScreen.style.display = "flex";

    // Play death sound

    scambotDeathSound.currentTime = 0;

    scambotDeathSound.play().catch(console.error);

    console.log("YOU DIED TO SCAMBOT!");
}


// =====================================
// STOP SCAMBOT
// =====================================

function stopScambot() {

    clearTimeout(scamSpawnTimer);
    clearTimeout(scamDeathTimer);

    scamSpawnTimer = null;
    scamDeathTimer = null;

    scamActive = false;

    scambotImage.style.display = "none";
    scambotPayButton.style.display = "none";
}


// =====================================
// PAY BUTTON
// =====================================

scambotPayButton.addEventListener("click", event => {

    event.preventDefault();
    event.stopPropagation();

    payScambot();

});


// =====================================
// VISIBILITY LOOP
// =====================================

function scambotVisibilityLoop() {

    updateScambotVisibility();
    updateCameraTicket();

    requestAnimationFrame(scambotVisibilityLoop);
}

scambotVisibilityLoop();


// =====================================
// INITIALIZE TIX
// =====================================

function startTixSystem() {

    // Starting balance

    tix = 25;

    // Reset tickets for a new night

    cameraTickets = {};

    updateTixDisplay();

    updateCameraTicket();

    console.log("TIX SYSTEM STARTED!");
}

console.log("SCAMBOT + TIX LOADED!");

// =====================================
// CHARACTER 9: DESPACITO
// =====================================

// ELEMENTS

const despacitoImage =
    document.getElementById("despacitoImage");

const despacitoDeathSound =
    document.getElementById("despacitoDeathSound");

const despacitoDeathScreen =
    document.getElementById("despacitoDeathScreen");


// =====================================
// STATE
// =====================================

// Possible states:
// cam6
// cam7
// cam8
// attacking
// stopped

let despacitoState = "stopped";

let despacitoMoveTimer = null;
let despacitoAttackTimer = null;
let despacitoKillTimer = null;

let despacitoRunning = false;


// =====================================
// CHECK GAME STATE
// =====================================

function despacitoGameEnded() {

    return (
        shiftComplete ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        laughDead ||
        phantomDead ||
        scamDead ||
        despacitoDead
    );
}


// =====================================
// START DESPACITO
// =====================================

function startDespacito() {

    if (despacitoGameEnded()) return;

    despacitoRunning = true;

    console.log("DESPACITO STARTED!");

    resetDespacito();
}


// =====================================
// RESET DESPACITO
// =====================================

function resetDespacito() {

    if (
        !despacitoRunning ||
        despacitoGameEnded()
    ) return;

    // Clear previous timers

    clearTimeout(despacitoMoveTimer);
    clearTimeout(despacitoAttackTimer);
    clearTimeout(despacitoKillTimer);

    despacitoMoveTimer = null;
    despacitoAttackTimer = null;
    despacitoKillTimer = null;

    // Return to CAM 6

    despacitoState = "cam6";

    despacitoImage.style.display = "none";

    console.log("DESPACITO RETURNED TO CAM 6");

    // Total travel time to CAM 8:
    // Randomly 10-12 seconds

    const travelTime =
        10000 + Math.random() * 2000;

    // CAM 7 halfway through

    const firstMove = travelTime / 2;

    despacitoMoveTimer = setTimeout(() => {

        moveDespacitoToCam7(travelTime / 2);

    }, firstMove);
}


// =====================================
// MOVE TO CAM 7
// =====================================

function moveDespacitoToCam7(nextDelay) {

    if (
        !despacitoRunning ||
        despacitoGameEnded()
    ) return;

    despacitoState = "cam7";

    despacitoImage.src =
        "characters/despacito/cam7.png";

    // Apply CAM 7 crop

    despacitoImage.classList.remove(
        "cam7",
        "cam8"
    );

    despacitoImage.classList.add("cam7");

    updateDespacitoVisibility();

    console.log("DESPACITO MOVED TO CAM 7");

    // Continue toward CAM 8

    despacitoMoveTimer = setTimeout(() => {

        moveDespacitoToCam8();

    }, nextDelay);
}


// =====================================
// MOVE TO CAM 8
// =====================================

function moveDespacitoToCam8() {

    if (
        !despacitoRunning ||
        despacitoGameEnded()
    ) return;

    despacitoState = "cam8";

    despacitoImage.src =
        "characters/despacito/cam8.png";

    // Apply CAM 8 crop

    despacitoImage.classList.remove(
        "cam7",
        "cam8"
    );

    despacitoImage.classList.add("cam8");

    updateDespacitoVisibility();

    console.log("DESPACITO REACHED CAM 8!");

    // Stay at CAM 8 for 5 seconds

    despacitoAttackTimer = setTimeout(() => {

        checkDespacitoLasers();

    }, 5000);
}


// =====================================
// CHECK CAM 8 LASERS
// =====================================

function checkDespacitoLasers() {

    if (
        !despacitoRunning ||
        despacitoGameEnded() ||
        despacitoState !== "cam8"
    ) return;

    console.log("DESPACITO CHECKING LASERS!");

    // =================================
    // LASERS ON = DESPACITO RESET
    // =================================

    if (laser8Active) {

        console.log(
            "DESPACITO BLOCKED BY LASERS!"
        );

        resetDespacito();

        return;
    }

    // =================================
    // LASERS OFF = DEATH SEQUENCE
    // =================================

    console.log(
        "DESPACITO GOT THROUGH THE VENTS!"
    );

    // Disappear from cameras

    despacitoState = "attacking";

    updateDespacitoVisibility();

    // Kill player after 8 seconds

    despacitoKillTimer = setTimeout(() => {

        despacitoKillPlayer();

    }, 8000);
}


// =====================================
// UPDATE VISIBILITY
// =====================================

function updateDespacitoVisibility() {

    if (
        !despacitoRunning ||
        despacitoGameEnded() ||
        !camerasOpen
    ) {

        despacitoImage.style.display = "none";
        return;
    }

    // Visible on CAM 7

    if (
        despacitoState === "cam7" &&
        currentCamera === 7
    ) {

        despacitoImage.style.display = "block";
        return;
    }

    // Visible on CAM 8

    if (
        despacitoState === "cam8" &&
        currentCamera === 8
    ) {

        despacitoImage.style.display = "block";
        return;
    }

    // Invisible elsewhere

    despacitoImage.style.display = "none";
}


// =====================================
// DESPACITO KILLS PLAYER
// =====================================

function despacitoKillPlayer() {

    if (
        !despacitoRunning ||
        despacitoGameEnded()
    ) return;

    despacitoDead = true;

    console.log("YOU DIED TO DESPACITO!");

    // Stop Despacito

    stopDespacito();

    // Stop other characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop music

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    despacitoDeathScreen.style.display = "flex";

    // Play death sound

    despacitoDeathSound.currentTime = 0;

    despacitoDeathSound.play().catch(console.error);
}


// =====================================
// STOP DESPACITO
// =====================================

function stopDespacito() {

    despacitoRunning = false;

    // Cancel all Despacito timers

    clearTimeout(despacitoMoveTimer);
    clearTimeout(despacitoAttackTimer);
    clearTimeout(despacitoKillTimer);

    despacitoMoveTimer = null;
    despacitoAttackTimer = null;
    despacitoKillTimer = null;

    despacitoState = "stopped";

    despacitoImage.style.display = "none";

    console.log("DESPACITO STOPPED!");
}


// =====================================
// VISIBILITY LOOP
// =====================================

function despacitoVisibilityLoop() {

    updateDespacitoVisibility();

    requestAnimationFrame(
        despacitoVisibilityLoop
    );
}

despacitoVisibilityLoop();

console.log("DESPACITO CHARACTER LOADED!");

// =====================================
// CHARACTER 10: BUILDERMAN
// =====================================

// ELEMENTS

const buildermanImage =
    document.getElementById("buildermanImage");

const buildermanDeathSound =
    document.getElementById("buildermanDeathSound");

const buildermanDeathScreen =
    document.getElementById("buildermanDeathScreen");


// =====================================
// BUILDERMAN STATE
// =====================================

// States:
// cam2
// cam4
// cam5
// window
// stopped

let buildermanState = "stopped";

let buildermanRunning = false;

let buildermanMoveTimer = null;
let buildermanLaserTimer = null;
let buildermanKillTimer = null;


// =====================================
// CHECK GAME STATE
// =====================================

function buildermanGameEnded() {

    return (
        shiftComplete ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        laughDead ||
        phantomDead ||
        scamDead ||
        despacitoDead ||
        buildermanDead
    );
}


// =====================================
// START BUILDERMAN
// =====================================

function startBuilderman() {

    if (buildermanGameEnded()) return;

    buildermanRunning = true;

    console.log("BUILDERMAN STARTED!");

    resetBuilderman();
}


// =====================================
// RESET BUILDERMAN
// =====================================

function resetBuilderman() {

    if (
        !buildermanRunning ||
        buildermanGameEnded()
    ) return;

    // Cancel previous timers

    clearTimeout(buildermanMoveTimer);
    clearTimeout(buildermanLaserTimer);
    clearTimeout(buildermanKillTimer);

    buildermanMoveTimer = null;
    buildermanLaserTimer = null;
    buildermanKillTimer = null;

    // Return to CAM 2

    buildermanState = "cam2";

    buildermanImage.style.display = "none";

    console.log("BUILDERMAN RETURNED TO CAM 2");

    // Random total travel time: 22-25 seconds

    const travelTime =
        22000 + Math.random() * 3000;

    // CAM 4 halfway through

    const firstMove = travelTime / 2;

    buildermanMoveTimer = setTimeout(() => {

        moveBuildermanToCam4(travelTime / 2);

    }, firstMove);
}


// =====================================
// MOVE TO CAM 4
// =====================================

function moveBuildermanToCam4(nextDelay) {

    if (
        !buildermanRunning ||
        buildermanGameEnded()
    ) return;

    buildermanState = "cam4";

    buildermanImage.src =
        "characters/builderman/cam4.png";

    buildermanImage.classList.remove(
        "cam4",
        "cam5",
        "window"
    );

    buildermanImage.classList.add("cam4");

    updateBuildermanVisibility();

    console.log("BUILDERMAN MOVED TO CAM 4");

    // Continue toward CAM 5

    buildermanMoveTimer = setTimeout(() => {

        moveBuildermanToCam5();

    }, nextDelay);
}


// =====================================
// MOVE TO CAM 5
// =====================================

function moveBuildermanToCam5() {

    if (
        !buildermanRunning ||
        buildermanGameEnded()
    ) return;

    buildermanState = "cam5";

    buildermanImage.src =
        "characters/builderman/cam5.png";

    buildermanImage.classList.remove(
        "cam4",
        "cam5",
        "window"
    );

    buildermanImage.classList.add("cam5");

    updateBuildermanVisibility();

    console.log("BUILDERMAN REACHED CAM 5!");

    // 5 seconds to reach the lasers

    buildermanLaserTimer = setTimeout(() => {

        checkBuildermanLasers();

    }, 5000);
}


// =====================================
// CHECK CAM 5 LASERS
// =====================================

function checkBuildermanLasers() {

    if (
        !buildermanRunning ||
        buildermanGameEnded() ||
        buildermanState !== "cam5"
    ) return;

    console.log("BUILDERMAN CHECKING LASERS!");

    // =================================
    // LASERS ON = RESET
    // =================================

    if (laser5Active) {

        console.log(
            "BUILDERMAN BLOCKED BY LASERS!"
        );

        resetBuilderman();

        return;
    }

    // =================================
    // LASERS OFF = WINDOW
    // =================================

    console.log(
        "BUILDERMAN GOT PAST THE LASERS!"
    );

    buildermanState = "window";

    buildermanImage.src =
        "characters/builderman/window.png";

    buildermanImage.classList.remove(
        "cam4",
        "cam5",
        "window"
    );

    buildermanImage.classList.add("window");

    updateBuildermanVisibility();

    // 5 seconds until death

    buildermanKillTimer = setTimeout(() => {

        buildermanKillPlayer();

    }, 5000);
}


// =====================================
// UPDATE BUILDERMAN VISIBILITY
// =====================================

function updateBuildermanVisibility() {

    if (
        !buildermanRunning ||
        buildermanGameEnded()
    ) {

        buildermanImage.style.display = "none";
        return;
    }

    // =================================
    // OFFICE WINDOW
    // =================================

    if (buildermanState === "window") {

    buildermanImage.style.display =
        (!camerasOpen && lightsOn) ? "block" : "none";

    return;
}

    // Hide on office

    if (!camerasOpen) {

        buildermanImage.style.display = "none";
        return;
    }

    // =================================
    // CAM 4
    // =================================

    if (
        buildermanState === "cam4" &&
        currentCamera === 4
    ) {

        buildermanImage.style.display = "block";
        return;
    }

    // =================================
    // CAM 5
    // =================================

    if (
        buildermanState === "cam5" &&
        currentCamera === 5
    ) {

        buildermanImage.style.display = "block";
        return;
    }

    // Invisible elsewhere

    buildermanImage.style.display = "none";
}


// =====================================
// BUILDERMAN KILLS PLAYER
// =====================================

function buildermanKillPlayer() {

    if (
        !buildermanRunning ||
        buildermanGameEnded()
    ) return;

    buildermanDead = true;

    console.log("YOU DIED TO BUILDERMAN!");

    // Stop Builderman

    stopBuilderman();

    // Stop all existing characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop music

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    buildermanDeathScreen.style.display = "flex";

    // Play death sound

    buildermanDeathSound.currentTime = 0;

    buildermanDeathSound.play().catch(console.error);
}


// =====================================
// STOP BUILDERMAN
// =====================================

function stopBuilderman() {

    buildermanRunning = false;

    clearTimeout(buildermanMoveTimer);
    clearTimeout(buildermanLaserTimer);
    clearTimeout(buildermanKillTimer);

    buildermanMoveTimer = null;
    buildermanLaserTimer = null;
    buildermanKillTimer = null;

    buildermanState = "stopped";

    buildermanImage.style.display = "none";

    console.log("BUILDERMAN STOPPED!");
}


console.log("BUILDERMAN CHARACTER LOADED!");

// =====================================
// CHARACTER 11: PHANTOM YOU
// =====================================

// ELEMENTS

const phantomYouOverlay =
    document.getElementById("phantomYouOverlay");

const phantomYouDeathSound =
    document.getElementById("phantomYouDeathSound");

const phantomYouDeathScreen =
    document.getElementById("phantomYouDeathScreen");


// =====================================
// STATE
// =====================================

let phantomYouActive = false;
let phantomYouRunning = false;
let phantomYouFading = false;

let phantomYouSpawnTimer = null;
let phantomYouDeathTimer = null;
let phantomYouFadeTimer = null;


// =====================================
// CHECK GAME STATE
// =====================================

function phantomYouGameEnded() {

    return (
        shiftComplete ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        laughDead ||
        phantomDead ||
        scamDead ||
        despacitoDead ||
        buildermanDead ||
        phantomYouDead
    );
}


// =====================================
// START PHANTOM YOU
// =====================================

function startPhantomYou() {

    if (phantomYouGameEnded()) return;

    phantomYouRunning = true;

    schedulePhantomYouSpawn();

    console.log("PHANTOM YOU STARTED!");
}


// =====================================
// SCHEDULE SPAWN
// =====================================

function schedulePhantomYouSpawn() {

    if (
        !phantomYouRunning ||
        phantomYouGameEnded()
    ) return;

    clearTimeout(phantomYouSpawnTimer);

    // Random 7-9 second interval

    const delay =
        7000 + Math.random() * 2000;

    phantomYouSpawnTimer = setTimeout(() => {

        spawnPhantomYou();

    }, delay);
}


// =====================================
// SPAWN PHANTOM YOU
// =====================================

function spawnPhantomYou() {

    if (
        !phantomYouRunning ||
        phantomYouActive ||
        phantomYouGameEnded()
    ) return;

    phantomYouActive = true;
    phantomYouFading = false;

    // Prepare fade-in

    phantomYouOverlay.classList.remove("visible");

    phantomYouOverlay.style.display = "block";

    // Force browser to recognize opacity 0
    void phantomYouOverlay.offsetWidth;

    // Fade in over 0.5 seconds

    phantomYouOverlay.classList.add("visible");

    console.log("PHANTOM YOU SPAWNED!");

    // 4 seconds until death

    phantomYouDeathTimer = setTimeout(() => {

        if (phantomYouActive) {
            phantomYouKillPlayer();
        }

    }, 4000);

    // If both lasers are already on,
    // Phantom You is immediately countered.

    checkPhantomYouLasers();
}


// =====================================
// CHECK BOTH LASERS
// =====================================

function checkPhantomYouLasers() {

    if (
        !phantomYouActive ||
        phantomYouFading ||
        phantomYouGameEnded()
    ) return;

    // BOTH lasers must be active

    if (laser5Active && laser8Active) {

        console.log(
            "PHANTOM YOU BLOCKED BY BOTH LASERS!"
        );

        dealWithPhantomYou();
    }
}


// =====================================
// SUCCESSFUL COUNTER
// =====================================

function dealWithPhantomYou() {

    if (!phantomYouActive || phantomYouFading) return;

    phantomYouActive = false;
    phantomYouFading = true;

    // Cancel death timer

    clearTimeout(phantomYouDeathTimer);
    phantomYouDeathTimer = null;

    // Start fade-out

    phantomYouOverlay.classList.remove("visible");

    console.log("PHANTOM YOU DEALT WITH!");

    // Wait for 0.5-second fade-out

    clearTimeout(phantomYouFadeTimer);

    phantomYouFadeTimer = setTimeout(() => {

        phantomYouOverlay.style.display = "none";

        phantomYouFading = false;

        // Schedule next spawn

        if (
            phantomYouRunning &&
            !phantomYouGameEnded()
        ) {
            schedulePhantomYouSpawn();
        }

    }, 500);
}


// =====================================
// PHANTOM YOU KILLS PLAYER
// =====================================

function phantomYouKillPlayer() {

    if (
        !phantomYouActive ||
        phantomYouGameEnded()
    ) return;

    phantomYouDead = true;

    console.log("YOU DIED TO PHANTOM YOU!");

    // Stop Phantom You

    stopPhantomYou();

    // Stop other characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop audio

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    phantomYouDeathScreen.style.display = "flex";

    // Play death sound

    phantomYouDeathSound.currentTime = 0;

    phantomYouDeathSound.play().catch(console.error);
}


// =====================================
// STOP PHANTOM YOU
// =====================================

function stopPhantomYou() {

    phantomYouRunning = false;
    phantomYouActive = false;
    phantomYouFading = false;

    clearTimeout(phantomYouSpawnTimer);
    clearTimeout(phantomYouDeathTimer);
    clearTimeout(phantomYouFadeTimer);

    phantomYouSpawnTimer = null;
    phantomYouDeathTimer = null;
    phantomYouFadeTimer = null;

    phantomYouOverlay.classList.remove("visible");

    phantomYouOverlay.style.display = "none";

    console.log("PHANTOM YOU STOPPED!");
}


console.log("PHANTOM YOU CHARACTER LOADED!");

// =====================================
// MOBILE TIX COLLECTION
// =====================================

function checkMobileTicket(touch) {

    if (!camerasOpen || scamGameEnded()) return;

    const ticket = cameraTickets[currentCamera];

    if (!ticket || ticket.collected) return;

    const rect = cameraTicket.getBoundingClientRect();

    const x = touch.clientX;
    const y = touch.clientY;

    // Check whether finger is over ticket
    if (
        x >= rect.left &&
        x <= rect.right &&
        y >= rect.top &&
        y <= rect.bottom
    ) {
        collectCameraTicket();
    }
}

// Collect when touching ticket
game.addEventListener("touchstart", event => {

    for (const touch of event.touches) {
        checkMobileTicket(touch);
    }

}, { passive: true });

// Collect when dragging finger over ticket
game.addEventListener("touchmove", event => {

    for (const touch of event.touches) {
        checkMobileTicket(touch);
    }

}, { passive: true });

// =====================================
// CHARACTER 12: ACORN HAIR
// =====================================

// ELEMENTS

const acornContainer =
    document.getElementById("acornContainer");

const acornHitSound =
    document.getElementById("acornHitSound");

const acornDeathSound =
    document.getElementById("acornDeathSound");

const acornDeathScreen =
    document.getElementById("acornDeathScreen");


// =====================================
// STATE
// =====================================

let acornRunning = false;

let acornSpawnTimer = null;

let activeAcorns = [];

let acornIdCounter = 0;


// =====================================
// CHECK GAME STATE
// =====================================

function acornGameEnded() {

    return (
        shiftComplete ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        laughDead ||
        phantomDead ||
        scamDead ||
        despacitoDead ||
        buildermanDead ||
        phantomYouDead ||
        acornDead
    );
}


// =====================================
// START ACORN HAIR
// =====================================

function startAcornHair() {

    if (acornGameEnded()) return;

    acornRunning = true;

    scheduleAcornSpawn();

    console.log("ACORN HAIR STARTED!");
}


// =====================================
// SCHEDULE SPAWN
// =====================================

function scheduleAcornSpawn() {

    if (!acornRunning || acornGameEnded()) return;

    clearTimeout(acornSpawnTimer);

    const delay =
        2000 + Math.random() * 1000;

    acornSpawnTimer = setTimeout(() => {

        spawnAcornHair();

    }, delay);
}


// =====================================
// SPAWN ACORN HAIR
// =====================================

function spawnAcornHair() {

    if (!acornRunning || acornGameEnded()) return;

    // Create individual Acorn Hair

    const acorn = document.createElement("div");

    acorn.className = "acornHair";

    // Random position
    // Keep inside the game area

    // Centralized spawn area

    const x = 25 + Math.random() * 40;
    const y = 20 + Math.random() * 40;

    acorn.style.left = x + "%";
    acorn.style.top = y + "%";

    // Create image

    const img = document.createElement("img");

    img.src = "characters/acornhair/acorn.PNG";
    img.draggable = false;

    acorn.appendChild(img);

    // Store character data

    const data = {
        id: ++acornIdCounter,
        element: acorn,
        hits: 0
    };

    activeAcorns.push(data);

    // Click interaction

    acorn.addEventListener("click", event => {

        event.preventDefault();
        event.stopPropagation();

        hitAcornHair(data);
    });

    // Add to game

    acornContainer.appendChild(acorn);

    console.log(
        "ACORN HAIR SPAWNED!",
        activeAcorns.length,
        "ACTIVE"
    );

    // More than 2 active = death

    if (activeAcorns.length > 2) {

        acornHairKillPlayer();
        return;
    }

    // Schedule another spawn

    scheduleAcornSpawn();
}


// =====================================
// CLICK ACORN HAIR
// =====================================

function hitAcornHair(data) {

    if (!acornRunning || acornGameEnded()) return;

    if (!activeAcorns.includes(data)) return;

    data.hits++;

    // Play hit sound every click
    // Clone allows overlapping sounds

    const sound = acornHitSound.cloneNode();

    sound.currentTime = 0;

    sound.play().catch(console.error);

    // Fade with each hit

    if (data.hits === 1) {

        data.element.style.opacity = "0.5";

        console.log("ACORN HAIR HIT ONCE!");
    }

    else if (data.hits >= 2) {

        // Remove character

        data.element.remove();

        activeAcorns =
            activeAcorns.filter(a => a !== data);

        console.log(
            "ACORN HAIR REMOVED!",
            activeAcorns.length,
            "REMAINING"
        );
    }
}


// =====================================
// ACORN HAIR KILLS PLAYER
// =====================================

function acornHairKillPlayer() {

    if (acornGameEnded()) return;

    acornDead = true;

    console.log("YOU DIED TO ACORN HAIR!");

    // Stop Acorn Hair

    stopAcornHair();

    // Stop other characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopGoldenRoblox();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop music

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    acornDeathScreen.style.display = "flex";

    // Play death sound

    acornDeathSound.currentTime = 0;

    acornDeathSound.play().catch(console.error);
}


// =====================================
// STOP ACORN HAIR
// =====================================

function stopAcornHair() {

    acornRunning = false;

    clearTimeout(acornSpawnTimer);
    acornSpawnTimer = null;

    // Remove all active Acorns

    activeAcorns.forEach(data => {
        data.element.remove();
    });

    activeAcorns = [];

    console.log("ACORN HAIR STOPPED!");
}


console.log("ACORN HAIR CHARACTER LOADED!");

// =====================================
// CHARACTER 13: GOLDEN ROBLOX
// =====================================

// ELEMENTS

const goldenRobloxImage =
    document.getElementById("goldenRobloxImage");

const goldenRobloxDeathSound =
    document.getElementById("goldenRobloxDeathSound");

const goldenRobloxDeathScreen =
    document.getElementById("goldenRobloxDeathScreen");


// =====================================
// STATE
// =====================================

let goldenRobloxRunning = false;
let goldenRobloxWaiting = false;
let goldenRobloxVisible = false;

let goldenRobloxSpawnTimer = null;
let goldenRobloxDeathTimer = null;


// =====================================
// CHECK GAME STATE
// =====================================

function goldenRobloxGameEnded() {

    return (
        shiftComplete ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        laughDead ||
        phantomDead ||
        scamDead ||
        despacitoDead ||
        buildermanDead ||
        phantomYouDead ||
        acornDead ||
        goldenRobloxDead
    );
}


// =====================================
// START GOLDEN ROBLOX
// =====================================

function startGoldenRoblox() {

    if (goldenRobloxGameEnded()) return;

    goldenRobloxRunning = true;

    scheduleGoldenRobloxSpawn();

    console.log("GOLDEN ROBLOX STARTED!");
}


// =====================================
// SCHEDULE SPAWN
// =====================================

function scheduleGoldenRobloxSpawn() {

    if (
        !goldenRobloxRunning ||
        goldenRobloxGameEnded()
    ) return;

    clearTimeout(goldenRobloxSpawnTimer);

    const delay = 4000 + Math.random() * 1000;

    goldenRobloxSpawnTimer = setTimeout(() => {

        if (
            !goldenRobloxRunning ||
            goldenRobloxGameEnded()
        ) return;

        // Golden Roblox is ready to spawn
        goldenRobloxWaiting = true;

        console.log("GOLDEN ROBLOX READY TO SPAWN!");

        // Spawn immediately if cameras are already down
        if (!camerasOpen) {
            goldenRobloxCameraLowered();
        }

    }, delay);
}


// =====================================
// CAMERA LOWER EVENT
// =====================================

function goldenRobloxCameraLowered() {

    if (
        !goldenRobloxRunning ||
        !goldenRobloxWaiting ||
        goldenRobloxVisible ||
        goldenRobloxGameEnded()
    ) return;

    // Cameras must be closed

    if (camerasOpen) return;

    goldenRobloxWaiting = false;
    goldenRobloxVisible = true;

    goldenRobloxImage.style.display = "block";

    console.log("GOLDEN ROBLOX APPEARED!");

    // 1.5 seconds until death

    goldenRobloxDeathTimer = setTimeout(() => {

        if (goldenRobloxVisible) {
            goldenRobloxKillPlayer();
        }

    }, 1500);
}


// =====================================
// COUNTER GOLDEN ROBLOX
// =====================================

function dealWithGoldenRoblox() {

    if (
        !goldenRobloxVisible ||
        goldenRobloxGameEnded()
    ) return;

    // Must open cameras to counter him

    if (!camerasOpen) return;

    goldenRobloxVisible = false;

    clearTimeout(goldenRobloxDeathTimer);
    goldenRobloxDeathTimer = null;

    goldenRobloxImage.style.display = "none";

    console.log("GOLDEN ROBLOX DEALT WITH!");

    // Schedule next spawn

    scheduleGoldenRobloxSpawn();
}


// =====================================
// GOLDEN ROBLOX DEATH
// =====================================

function goldenRobloxKillPlayer() {

    if (
        !goldenRobloxVisible ||
        goldenRobloxGameEnded()
    ) return;

    goldenRobloxDead = true;

    stopGoldenRoblox();

    // Stop all existing characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopChillDino();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop music

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    goldenRobloxDeathScreen.style.display = "flex";

    // Play death sound

    goldenRobloxDeathSound.currentTime = 0;

    goldenRobloxDeathSound.play().catch(console.error);

    console.log("YOU DIED TO GOLDEN ROBLOX!");
}


// =====================================
// STOP GOLDEN ROBLOX
// =====================================

function stopGoldenRoblox() {

    goldenRobloxRunning = false;
    goldenRobloxWaiting = false;
    goldenRobloxVisible = false;

    clearTimeout(goldenRobloxSpawnTimer);
    clearTimeout(goldenRobloxDeathTimer);

    goldenRobloxSpawnTimer = null;
    goldenRobloxDeathTimer = null;

    goldenRobloxImage.style.display = "none";
}


console.log("GOLDEN ROBLOX CHARACTER LOADED!");

// =====================================
// CHARACTER 14: CHILL DINO
// =====================================

// ELEMENTS

const chillDinoImage =
    document.getElementById("chillDinoImage");

const chillDinoDeathSound =
    document.getElementById("chillDinoDeathSound");

const chillDinoDeathScreen =
    document.getElementById("chillDinoDeathScreen");


// =====================================
// STATE
// =====================================

let chillDinoRunning = false;
let chillDinoActive = false;

let chillDinoFlashes = 0;

let chillDinoSpawnTimer = null;
let chillDinoDeathTimer = null;


// =====================================
// CHECK GAME STATE
// =====================================

function chillDinoGameEnded() {

    return (
        shiftComplete ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        laughDead ||
        phantomDead ||
        scamDead ||
        despacitoDead ||
        buildermanDead ||
        phantomYouDead ||
        acornDead ||
        goldenRobloxDead ||
        chillDinoDead
    );
}


// =====================================
// START CHILL DINO
// =====================================

function startChillDino() {

    if (chillDinoGameEnded()) return;

    chillDinoRunning = true;

    scheduleChillDinoSpawn();

    console.log("CHILL DINO STARTED!");
}


// =====================================
// SCHEDULE SPAWN
// =====================================

function scheduleChillDinoSpawn() {

    if (
        !chillDinoRunning ||
        chillDinoGameEnded()
    ) return;

    clearTimeout(chillDinoSpawnTimer);

    const delay =
        4000 + Math.random() * 1000;

    chillDinoSpawnTimer = setTimeout(() => {

        spawnChillDino();

    }, delay);
}


// =====================================
// SPAWN CHILL DINO
// =====================================

function spawnChillDino() {

    if (
        !chillDinoRunning ||
        chillDinoActive ||
        chillDinoGameEnded()
    ) return;

    chillDinoActive = true;
    chillDinoFlashes = 0;

    console.log("CHILL DINO SPAWNED!");

    updateChillDinoVisibility();

    // 6 seconds until death

    chillDinoDeathTimer = setTimeout(() => {

        if (chillDinoActive) {
            chillDinoKillPlayer();
        }

    }, 6000);
}


// =====================================
// UPDATE VISIBILITY
// =====================================

function updateChillDinoVisibility() {

    const visible =
        chillDinoActive &&
        !camerasOpen &&
        lightsOn &&
        !chillDinoGameEnded();

    chillDinoImage.style.display =
        visible ? "block" : "none";
}


// =====================================
// REGISTER LIGHT FLASH
// =====================================

function registerChillDinoFlash() {

    if (
        !chillDinoRunning ||
        !chillDinoActive ||
        chillDinoGameEnded()
    ) return;

    // Only count light activations in office

    if (camerasOpen || !lightsOn) return;

    chillDinoFlashes++;

    console.log(
        "CHILL DINO FLASH:",
        chillDinoFlashes,
        "/ 3"
    );

    // Three flashes defeats Dino

    if (chillDinoFlashes >= 3) {

        dealWithChillDino();
    }
}


// =====================================
// DEAL WITH CHILL DINO
// =====================================

function dealWithChillDino() {

    if (!chillDinoActive) return;

    chillDinoActive = false;

    clearTimeout(chillDinoDeathTimer);
    chillDinoDeathTimer = null;

    chillDinoImage.style.display = "none";

    console.log("CHILL DINO DEALT WITH!");

    scheduleChillDinoSpawn();
}


// =====================================
// CHILL DINO DEATH
// =====================================

function chillDinoKillPlayer() {

    if (
        !chillDinoActive ||
        chillDinoGameEnded()
    ) return;

    chillDinoDead = true;

    stopChillDino();

    // Stop all existing characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopJohnDoe();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop music

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    chillDinoDeathScreen.style.display = "flex";

    // Play death sound

    chillDinoDeathSound.currentTime = 0;

    chillDinoDeathSound.play().catch(console.error);

    console.log("YOU DIED TO CHILL DINO!");
}


// =====================================
// STOP CHILL DINO
// =====================================

function stopChillDino() {

    chillDinoRunning = false;
    chillDinoActive = false;

    clearTimeout(chillDinoSpawnTimer);
    clearTimeout(chillDinoDeathTimer);

    chillDinoSpawnTimer = null;
    chillDinoDeathTimer = null;

    chillDinoImage.style.display = "none";
}


console.log("CHILL DINO CHARACTER LOADED!");

// =====================================
// CHARACTER 15: JOHN DOE
// =====================================

// ELEMENTS

const johnDoeImage =
    document.getElementById("johnDoeImage");

const johnDoeDeathSound =
    document.getElementById("johnDoeDeathSound");

const johnDoeDeathScreen =
    document.getElementById("johnDoeDeathScreen");


// =====================================
// STATE
// =====================================

let johnDoeRunning = false;
let johnDoeAtWindow = false;

let johnDoeSpawnTimer = null;
let johnDoeDeathTimer = null;

let johnDoeWindowStart = 0;


// =====================================
// CHECK GAME STATE
// =====================================

function johnDoeGameEnded() {

    return (
        shiftComplete ||
        zombieDead ||
        shedDead ||
        felipeDead ||
        pizzaDead ||
        drakoDead ||
        laughDead ||
        phantomDead ||
        scamDead ||
        despacitoDead ||
        buildermanDead ||
        phantomYouDead ||
        acornDead ||
        goldenRobloxDead ||
        chillDinoDead ||
        johnDoeDead
    );
}


// =====================================
// START JOHN DOE
// =====================================

function startJohnDoe() {

    if (johnDoeGameEnded()) return;

    johnDoeRunning = true;

    scheduleJohnDoeArrival();

    console.log("JOHN DOE STARTED!");
}


// =====================================
// SCHEDULE ARRIVAL
// =====================================

function scheduleJohnDoeArrival() {

    if (
        !johnDoeRunning ||
        johnDoeGameEnded()
    ) return;

    clearTimeout(johnDoeSpawnTimer);

    const delay =
        20000 + Math.random() * 2000;

    johnDoeSpawnTimer = setTimeout(() => {

        johnDoeArrives();

    }, delay);
}


// =====================================
// JOHN DOE ARRIVES
// =====================================

function johnDoeArrives() {

    if (
        !johnDoeRunning ||
        johnDoeGameEnded()
    ) return;

    johnDoeAtWindow = true;

    johnDoeWindowStart = performance.now();

    console.log("JOHN DOE ARRIVED AT WINDOW!");

    updateJohnDoeVisibility();

    // 5 seconds until death

    johnDoeDeathTimer = setTimeout(() => {

        if (johnDoeAtWindow) {
            johnDoeKillPlayer();
        }

    }, 5000);
}


// =====================================
// UPDATE VISIBILITY
// =====================================

function updateJohnDoeVisibility() {

    const visible =
        johnDoeAtWindow &&
        !camerasOpen &&
        lightsOn &&
        !johnDoeGameEnded();

    johnDoeImage.style.display =
        visible ? "block" : "none";
}


// =====================================
// REGISTER LIGHT FLASH
// =====================================

function registerJohnDoeFlash() {

    if (
        !johnDoeRunning ||
        !johnDoeAtWindow ||
        johnDoeGameEnded()
    ) return;

    if (camerasOpen || !lightsOn) return;

    // Time since arriving

    const elapsed =
        (performance.now() - johnDoeWindowStart) / 1000;

    const remaining = 5 - elapsed;

    console.log(
        "JOHN DOE TIME REMAINING:",
        remaining.toFixed(2)
    );

    // Only successful in final 2 seconds

    if (remaining <= 2 && remaining > 0) {

        dealWithJohnDoe();
    }
}


// =====================================
// DEAL WITH JOHN DOE
// =====================================

function dealWithJohnDoe() {

    if (!johnDoeAtWindow) return;

    johnDoeAtWindow = false;

    clearTimeout(johnDoeDeathTimer);
    johnDoeDeathTimer = null;

    johnDoeImage.style.display = "none";

    console.log("JOHN DOE DEALT WITH!");

    // Restart journey

    scheduleJohnDoeArrival();
}


// =====================================
// JOHN DOE DEATH
// =====================================

function johnDoeKillPlayer() {

    if (
        !johnDoeAtWindow ||
        johnDoeGameEnded()
    ) return;

    johnDoeDead = true;

    stopJohnDoe();

    // Stop other characters

    stopZombie();
    stopShedletsky();
    stopFelipe();
    stopPizzaGuy();
    stopDrakobloxxer();
    stopLaughability();
    stopPhantom();
    stopScambot();
    stopDespacito();
    stopBuilderman();
    stopPhantomYou();
    stopAcornHair();
    stopGoldenRoblox();
    stopChillDino();

    // Cancel night events

    nightTimers.forEach(clearTimeout);
    nightTimers = [];

    // Stop music

    nightMusic.pause();
    heartSound.pause();
    connectionSound.pause();

    // Hide game

    gameScreen.style.display = "none";

    // Show death screen

    johnDoeDeathScreen.style.display = "flex";

    // Play death sound

    johnDoeDeathSound.currentTime = 0;

    johnDoeDeathSound.play().catch(console.error);

    console.log("YOU DIED TO JOHN DOE!");
}


// =====================================
// STOP JOHN DOE
// =====================================

function stopJohnDoe() {

    johnDoeRunning = false;
    johnDoeAtWindow = false;

    clearTimeout(johnDoeSpawnTimer);
    clearTimeout(johnDoeDeathTimer);

    johnDoeSpawnTimer = null;
    johnDoeDeathTimer = null;

    johnDoeImage.style.display = "none";
}


console.log("JOHN DOE CHARACTER LOADED!");