const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('glitch', {
    resizeWindow: (width, height) =>
    ipcRenderer.send('resize-window', width, height),
    runBlingbara: () => ipcRenderer.send('run-blingbara'),
    moveWindow: (x, y) => ipcRenderer.send('move-window', x, y),
    moveWindowBy: (dx, dy) => ipcRenderer.send('move-window-by', dx, dy),
    onMovementBlocked: (callback) => {
        ipcRenderer.on('movement-blocked', (_event, data) => {
            callback(data);
        })
    },
    onStartUpGreeting: (callback) => {
        ipcRenderer.on('show-startup-greeting', (__event, message) => {
            callback(message);
        });
    }
});