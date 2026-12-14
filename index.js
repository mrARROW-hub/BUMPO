
const { app, BrowserWindow, ipcMain, screen } = require('electron');
const path = require('path');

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

    icon: path.join(__dirname, 'assets', 'blingbara', 'blingbara', 'glitch-icon.ico')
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
        resizable: false,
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

ipcMain.on('run-blingbara', () => {
    createBlingbaraWindow();

    if (welcomeWindow && !welcomeWindow.isDestroyed()) {
        welcomeWindow.close();
    }
});
ipcMain.on('resize-window', (event, width, height) => {
    const win = BrowserWindow.fromWebContents(event.sender);

    if (!win) return;

    win.setSize(width, height);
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