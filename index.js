const { app, BrowserWindow} = require('electron');
function createWindow() {
    const win = new BrowserWindow({
    width: 111,
    height: 120,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    resizable: false
    });
    win.loadFile('index.html');
}

app.whenReady().then(createWindow);