import { app, BrowserWindow } from 'electron'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

let mainWindow: BrowserWindow | null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 480,
    height: 700,
    resizable: false, // Window tidak bisa di-resize (SRS WR-02)
    maximizable: false, // Tombol maximize mati (SRS WR-02 & WR-08)
    fullscreenable: false, // Tidak bisa fullscreen (SRS WR-03)
    center: true, // Muncul di tengah layar (SRS WR-05)
    autoHideMenuBar: true, // Sembunyikan menu bar default Windows
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  })

  // vite-plugin-electron akan otomatis mengisi VITE_DEV_SERVER_URL saat run dev
  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    // Path saat aplikasi sudah di-build jadi .exe
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})