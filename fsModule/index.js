const fs = require('fs')
const path = require('path')

function writeFileSync(file, data) {
    fs.writeFileSync(file, data)
}

function readFileSync(file) {
    return fs.readFileSync(file, 'utf-8')
}

function updateFileSync(file, data) {
    fs.writeFileSync(file, data)
}

function deleteFileSync(file) {
    fs.unlinkSync(file)
}

function cleanFileSync(file) {
    let data = fs.readFileSync(file, 'utf-8')
    data = data.replace(/[0-9]/g, '').toLowerCase()
    fs.writeFileSync(file, data)
}

function copyFileSync(src, dest) {
    fs.copyFileSync(src, dest)
}

function createDirSync(dir) {
    fs.mkdirSync(dir)
}

function removeDirSync(dir) {
    fs.rmSync(dir, { recursive: true })
}

module.exports = {
    writeFileSync,
    readFileSync,
    updateFileSync,
    deleteFileSync,
    cleanFileSync,
    copyFileSync,
    createDirSync,
    removeDirSync
}