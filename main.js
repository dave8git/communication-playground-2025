// main.js 
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1000,
        minHeight: 600,
        backgroundColor: '#0f1720',
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
            enableRemoteModule: false
        },
        // autoHideMenuBar: true, // hide default menu
        // frame: false,
        // titleBarStyle: 'hidden'
    });
    mainWindow.loadFile(
        path.join(__dirname, 'index.html') // goes one level up --> project-root/
    ); // załaduj index.html z katalogu Renderer

    if (process.env.NODE_ENV === 'development') { // open dev tools in development mode
        mainWindow.webContents.openDevTools();
    }

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

// IPCs
ipcMain.handle('do-something', async (event, arg) => {  // ---> HANDLE
    console.log('Received in handler - ipc - handle - mainjs', arg);
    await new Promise(resolve => setTimeout(resolve, 500)); // resolve jest bo jest to czesc promise'a, gdyby by cos takiego: setTimeout(() => resolve("done"), 500); to by zwrocilo "done"
    return {
        success: true,
        message: "Main process handled the request",
        timestamp: new Date().toISOString(),
        receivedData: arg
    };
});

ipcMain.on('pong',  (event, message) => { 
    console.log('pong message', message);
    mainWindow.webContents.send('pong-received', {
        message: 'main got the pong',
        original: message,
    });
});

setInterval(() => {
    if (mainWindow && !mainWindow.isDestroyed()) { // sprawdzamy czy okno jest
        mainWindow.webContents.send('ping', { // wysylamy pinga do renderera
            message: 'Ping from main',
            timestamp: new Date().toISOString(),
        });
    };
}, 3000);

// lifecycle

app.whenReady().then(() => {
    createWindow();
});

app.on('before-quit', () => {
    console.log('Closing application...');
});

