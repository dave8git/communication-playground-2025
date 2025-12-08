const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    ping: (cb) => ipcRenderer.on('ping', (event, data) => cb(data)),
    pong: (message) => ipcRenderer.send('pong', message), // wysyla do renderera i nie oczekuje na odpowiedz // funkcja strzalkowa bedzie wykonana pozniej przez renderer
    doSomething: (data) => { return ipcRenderer.invoke('do-something', data)},// mozna bez return tylko strzalkowa () => ipcRenderer.invoke(...) // uruchamia/wysyla cos w Main i czeka na odpowiedz (komunikacja dwukanalowa)
    onPongReceived: (cb) => ipcRenderer.on('pong-received', (event, data) => cb(data)) 
});