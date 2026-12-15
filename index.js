const { app, BrowserWindow, ipcMain, screen } = require('electron');
const path = require('path');

const fs = require('fs');

let welcomeWindow = null;
let blingbaraWindow = null;

function createWelcomeWindow() {
    welcomeWindow = new BrowserWindow({
        width: 600,
        height: 900,
        resizable: false,
        autoHideMenuBar: true,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    welcomeWindow.loadFile('welcome.html');

    welcomeWindow.on('closed', () => {
        welcomeWindow = null;
    });
}

function createBlingbaraWindow() {
    if (blingbaraWindow && !blingbaraWindow.isDestroyed()) {
        blingbaraWindow.show();
        return;
    }

    blingbaraWindow = new BrowserWindow({
        width: 360,
        height: 200,
        transparent: true,
        frame: false,
        alwaysOnTop: true,
        resizable: true,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    blingbaraWindow.loadFile('index.html');

    blingbaraWindow.on('closed', () => {
        blingbaraWindow = null;
    });
}

const greetingFile = path.join(app.getPath('userData'), 'greeting-data.json');
function getStartUpGreeting() {
    let data = {};

    try {
        data = JSON.parse(fs.readFileSync(greetingFile, 'utf8'));
    } catch {
        // No saved data means this is the first launch.
    }

    const today = new Date().toLocaleDateString('en-CA');
    if (!data.hasOpenedBefore) {
        data.hasOpenedBefore = true;
        data.lastVisitDate = today;

        fs.writeFileSync(greetingFile, JSON.stringify(data, null, 2));

        return {
            type: 'first',
            message: "Oh! A new human! ( ˶°ㅁ°) !! I'm Blingbara. I'll be hanging around your desktop, keeping you company and occasionally causing a little chaos. Don't mind me. I'm royalty around here. Anyway... nice to meet you!"
        };
    }
    if (data.lastVisitDate !== today) {
        const greetings = [
            "Oh, you're back! I was starting to miss my favourite human.",
            "Another day, another opportunity to cause trouble.",
            "Look who decided to visit their favourite capybara!",
            "Welcome back! Your royal companion is ready."
        ];

        data.lastVisitDate = today;

        fs.writeFileSync(greetingFile, JSON.stringify(data, null, 2));

        return {
            type: 'daily',
            message: greetings[Math.floor(Math.random() * greetings.length)]
        };
    }

    return null;
}

ipcMain.on('run-blingbara', () => {
    const greeting = getStartUpGreeting();
    console.log("greeting result", greeting);

    createBlingbaraWindow();

    if (welcomeWindow && !welcomeWindow.isDestroyed()) {
        welcomeWindow.close();
    }

    if (greeting && blingbaraWindow) {
        const sendGreeting = () => {
            blingbaraWindow.webContents.send(
                'show-startup-greeting',
                greeting.message
            );
        };

        if (blingbaraWindow.webContents.isLoading()) {
            blingbaraWindow.webContents.once('did-finish-load', sendGreeting);
        } else {
            sendGreeting();
        }
    }
});
ipcMain.on('resize-window', (event, width, height) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win) return;

    const [x, y] = win.getPosition();
    const [oldWidth, oldHeight] = win.getSize();

    const newY = y + oldHeight - height;

    win.setBounds({
        x,
        y: newY,
        width,
        height
    });
});

ipcMain.on('move-window', (event, x, y) => {
    const win = BrowserWindow.fromWebContents(event.sender);

    if (win) {
        win.setPosition(Math.round(x), Math.round(y));
    }
});

ipcMain.on('move-window-by', (event, dx, dy) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win) return;

    const [x, y] = win.getPosition();
    const targetX = x + dx;
    const targetY = y + dy;

    const display = screen.getDisplayNearestPoint({ x, y });
    const area = display.workArea;
    const [windowWidth, windowHeight] = win.getSize();

    const newX = Math.max(area.x, Math.min(targetX, area.x + area.width - windowWidth));
    const newY = Math.max(area.y, Math.min(targetY, area.y + area.height - windowHeight));

    const hitEdge = newX !== targetX || newY !== targetY;

    win.setPosition(newX, newY);

    if (hitEdge) {
        event.sender.send('movement-blocked', {
            direction: dx < 0 ? 'left' : 'right'
        });
    }
});

app.whenReady().then(createWelcomeWindow);