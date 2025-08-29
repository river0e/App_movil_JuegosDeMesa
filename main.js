const { app, BrowserWindow } = require('electron');
const path = require('path'); // usamos path para eliminar advertencias

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Cargar index.html de manera segura usando path
  win.loadFile(path.join(__dirname, 'index.html'));
}

// Crear la ventana cuando Electron esté listo
app.whenReady().then(createWindow);

// Cerrar la app cuando se cierren todas las ventanas (excepto macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Reabrir ventana en macOS si no hay ninguna
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
