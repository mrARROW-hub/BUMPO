const { app, BrowserWindow} = require('electron');
function createWindow() {
    const win = new BrowserWindow({
    width: 300,
    height: 300,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    resizable: false
    });
    win.loadFile('index.html');
}

app.whenReady().then(createWindow);