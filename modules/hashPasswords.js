const bcrypt = require('bcrypt')

async function hashPasswords() {
    const passwords = Array.from({ length: 13 }, (_, i) => "pass" + i)

    for (let pass of passwords) {
        const start = Date.now()
        await bcrypt.hash(pass, 10)
        const end = Date.now()
        console.log(pass, "time:", end - start, "ms")
    }
}

module.exports = hashPasswords