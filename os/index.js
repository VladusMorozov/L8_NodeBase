const os = require('os')

function getOSInfo() {
    console.log("Platform:", os.platform())
    console.log("Free memory:", os.freemem() / 1024 / 1024 / 1024, "GB")
    console.log("Home dir:", os.homedir())
    console.log("Hostname:", os.hostname())
    console.log("Network:", os.networkInterfaces())
}

function checkMemory() {
    const free = os.freemem() / 1024 / 1024 / 1024
    return free > 4
}

function runIfAdmin() {
    if (process.env.MODE === "admin") {
        getOSInfo()
    } else {
        console.log("Access denied")
    }
}

module.exports = { getOSInfo, checkMemory, runIfAdmin }