const { app, BrowserWindow, ipcMain} = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 111,
        height: 120,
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

    win.loadFile('index.html');
}
ipcMain.on('move-window', (event, x, y) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (win) {
        win.setPosition(Math.round(x), Math.round(y));
    };
});
ipcMain.on('move-window-by', (event, dx, dy) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win) return;
    const [x, y] = win.getPosition();
    const targetX = x + dx;
    const targetY = y + dy;
    const { screen } = require('electron');
    const display = screen.getDisplayNearestPoint({ x, y });
    const area = display.workArea;

    const newX = Math.max(area.x, Math.min(x + dx, area.x + area.width - 111));
    const newY = Math.max(area.y, Math.min(y + dy, area.y + area.height - 120));

    const hitEdge = newX !== targetX || newY !== targetY;
    win.setPosition(newX, newY);
    if(hitEdge) {
         event.sender.send('movement-blocked', {
            direction: dx < 0 ? 'left' : 'right'
        });
    }
});

app.whenReady().then(createWindow);