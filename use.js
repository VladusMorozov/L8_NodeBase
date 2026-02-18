const fetchData = require('./modules/fetchData')
const sortStrings = require('./modules/sortStrings')
const hashPasswords = require('./modules/hashPasswords')
const fsModule = require('./fsModule')

async function run() {
    const result = await fetchData('https://jsonplaceholder.typicode.com/users')

    const names = result.data.map(u => u.name)
    const emails = result.data.map(u => u.email)

    const sorted = sortStrings(names)

    fsModule.createDirSync('users')
    fsModule.writeFileSync('users/names.txt', sorted.join('\n'))
    fsModule.writeFileSync('users/emails.txt', emails.join('\n'))
}
hashPasswords()
run()