// Creates articles/ArticleYYYYMMDD.tsx from the template.
// Usage: yarn article [YYYY-MM-DD]   (defaults to today)
// The article is picked up automatically by articles/ArticleList.tsx.
const fs = require('fs');

const templateFile = 'articles/ArticleTemplate.tsx.template'
let template = fs.readFileSync(templateFile, 'utf8');

const arg = process.argv[2]
let date = new Date()
if (arg !== undefined) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(arg)
    if (match === null) {
        console.error(`Invalid date "${arg}", expected YYYY-MM-DD`)
        process.exit(1)
    }
    date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    if (date.getMonth() !== Number(match[2]) - 1 || date.getDate() !== Number(match[3])) {
        console.error(`Invalid date "${arg}"`)
        process.exit(1)
    }
}

const year = date.getFullYear().toString()
const monthPad = (date.getMonth() + 1).toString().padStart(2, "0")
const dayPad = date.getDate().toString().padStart(2, "0")

const replacements = [
    {from: "YEAR", to: year},
    {from: "MONTH", to: date.getMonth().toString()}, // new Date() in the template takes a 0-based month
    {from: "DAY", to: date.getDate().toString()},
    {from: "MONTH_PAD", to: monthPad},
    {from: "DAY_PAD", to: dayPad},
]

replacements.forEach(replacement => {
    template = template.replaceAll('${' + replacement.from + '}', replacement.to)
})

const articleFileName = `Article${year}${monthPad}${dayPad}.tsx`

try {
    fs.writeFileSync(`articles/${articleFileName}`, template, {flag: 'wx'})
} catch (e) {
    if (e.code === 'EEXIST') {
        console.error(`articles/${articleFileName} already exists; pass another date: yarn article YYYY-MM-DD`)
        process.exit(1)
    }
    throw e
}

console.log(`Article generated: ${articleFileName}`)
