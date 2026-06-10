const { app, BrowserWindow, ipcMain } = require("electron")
const path = require("path")
const fs = require("fs")
const XLSX = require("xlsx")

let win

function createWindow(){
  win = new BrowserWindow({
    width:1200,
    height:800,
    webPreferences:{
      preload: path.join(__dirname,"preload.js"),
      contextIsolation:true
    }
  })

  win.loadFile("orders.html")
}

app.whenReady().then(createWindow)

/* SAVE EXCEL */

ipcMain.handle("save-excel", async (event, data)=>{

  const ws = XLSX.utils.aoa_to_sheet(data)
  const wb = XLSX.utils.book_new()

  XLSX.utils.book_append_sheet(wb, ws, "Daily Sheet")

  const downloads = app.getPath("downloads")
  const folder = path.join(downloads,"Reports")

  if(!fs.existsSync(folder)){
    fs.mkdirSync(folder)
  }

  const now = new Date()
  const date = now.toISOString().split("T")[0]
  const time = now.getHours()+"-"+now.getMinutes()+"-"+now.getSeconds()

  const filePath = path.join(
    folder,
    `DailySheet-${date}-${time}.xlsx`
  )

  XLSX.writeFile(wb, filePath)

})