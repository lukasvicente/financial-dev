const path = require('path');
const fs = require('fs');
const { app, BrowserWindow, shell } = require('electron');
const spawn = require('child_process').spawn;
const dotenv = require('dotenv');
dotenv.config();

const isDev = process.env.IS_DEV === "true";

let backendProcess;
let mainWindow;
let splashWindow;

function createSplash() {
  splashWindow = new BrowserWindow({
    width: 400,
    height: 300,
    frame: false,
    alwaysOnTop: true,
    transparent: true,
    resizable: false,
    center: true,
  });

  if (isDev) {
    splashWindow.loadFile(path.join(__dirname, "..", "public", "splash.html"));
  } else {  
    splashWindow.loadFile(path.join(app.getAppPath(), 'dist', 'splash.html'));
  }

}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1024,
    height: 650,
    autoHideMenuBar: true,
    resizable: true,
    frame: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  mainWindow.webContents.setWindowOpenHandler((edata) => {
    shell.openExternal(edata.url);
    return { action: "deny" };
  });


  if (isDev) {
    mainWindow.loadURL('http://localhost:3000');
  } else {
    const frontPath = path.join(app.getAppPath(), 'dist', 'index.html');
    mainWindow.loadFile(frontPath);
    //mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
  });

    mainWindow.once("ready-to-show", () => {
    if (splashWindow) {
      splashWindow.close();
      splashWindow = null;
    }
    mainWindow.show();
  });

  if (isDev) {
    // mainWindow.webContents.openDevTools();
  }
}

function startBackend() {

  const serverPath = isDev
    ? path.join( app.getAppPath(), 'src', 'server', 'server.js') // Dev
    : path.join(process.resourcesPath, 'server', 'server.js'); // Produção

  if (!fs.existsSync(serverPath)) {
    console.error('Arquivo server.js não encontrado em:', serverPath);
    return;
  }

  console.log('Iniciando backend em:', serverPath);

  try {
    backendProcess = spawn('node', [serverPath], {
      cwd: path.dirname(serverPath),
      detached: true,
      stdio: 'ignore',
      shell: false,
      windowsHide: true,
    });
    backendProcess.unref();
    
  } catch (err) {
    console.error('Erro ao iniciar backend:', err);
  }
}
//@TODO - Temporario pois gera brecha de segurança - desativar CORS
app.commandLine.appendSwitch('disable-features', 'OutOfBlinkCors');

app.whenReady().then(() => {
  createSplash();
  createWindow();
  setTimeout(startBackend, 500);

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
 
  if (backendProcess) backendProcess.kill();

  if (process.platform !== 'darwin') {
    app.quit();
  }
});