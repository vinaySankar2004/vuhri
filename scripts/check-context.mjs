import {readdir, readFile, stat} from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

// Every file an agent loads carries a context cost. The entry files are read at
// the start of every session, so they hold routing and live state only. The
// files a session reads to resume work stay lean too: between two deep cleans
// the unbudgeted ones doubled while the budgeted ones held. Detail belongs in
// the method, skill, space file, or record it describes, one link away.
const fixed = [
  {file: 'AGENTS.md', budget: 700},
  {file: 'local/NOW.md', budget: 450, private: true},
  {file: 'local/PROFILE.md', budget: 400, private: true},
  {file: 'local/artifacts/index.md', budget: 800, private: true},
]
const groups = [
  {dir: 'method', match: (name) => name.endsWith('.md'), budget: 1000},
  {dir: '.agents/skills', match: (name) => name.endsWith('SKILL.md'), budget: 800, depth: 2},
  {dir: '.agents/skills', match: (name) => name.includes('/references/') && name.endsWith('.md'), budget: 1000, depth: 3},
  {dir: 'local/preferences', match: (name) => name.endsWith('.md'), budget: 500, private: true},
  {dir: 'local/spaces', match: (name) => name.endsWith('/CONTEXT.md'), budget: 800, depth: 2, private: true},
]

const failures = []
let checked = 0

async function exists(file) {
  try {
    await stat(file)
    return true
  } catch {
    return false
  }
}

// A file that reaches its budget is split or has its budget raised, decided case
// by case (method/context-map.md). Raises for private files live in
// local/settings/budgets.json, so personal paths stay out of this repository.
const raisesFile = 'local/settings/budgets.json'
let raises = {}
const raised = []
if (await exists(raisesFile)) {
  try {
    raises = JSON.parse(await readFile(raisesFile, 'utf8'))
  } catch (error) {
    failures.push(`${raisesFile} is not valid JSON: ${error.message}`)
  }
  for (const [file, raise] of Object.entries(raises)) {
    if (!file.startsWith('local/')) failures.push(`${raisesFile} raises ${file}; shared budgets change in this script, with a lesson.`)
    if (!Number.isInteger(raise?.budget) || !raise?.reason || !raise?.date) {
      failures.push(`${raisesFile}: the raise for ${file} needs a whole-number budget, a reason, and a date.`)
    }
  }
}

async function measure(file, budget) {
  const name = file.split(path.sep).join('/')
  const raise = name.startsWith('local/') ? raises[name] : undefined
  if (raise?.budget) {
    raised.push(`${name} at ${raise.budget} (${raise.reason})`)
    budget = raise.budget
  }
  const words = (await readFile(file, 'utf8')).split(/\s+/).filter(Boolean).length
  checked += 1
  if (words > budget) failures.push(`${name} is ${words} words, over its ${budget} word budget.`)
}

async function walk(dir, depth) {
  const entries = await readdir(dir, {withFileTypes: true})
  const files = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory() && depth > 1) files.push(...(await walk(full, depth - 1)))
    else if (entry.isFile()) files.push(full)
  }
  return files
}

for (const {file, budget, private: isPrivate} of fixed) {
  if (await exists(file)) await measure(file, budget)
  else if (!isPrivate) failures.push(`${file} is missing.`)
}

for (const {dir, match, budget, depth = 1, private: isPrivate} of groups) {
  if (isPrivate && !(await exists(dir))) continue
  for (const file of await walk(dir, depth)) {
    if (match(file.split(path.sep).join('/'))) await measure(file, budget)
  }
}

if (failures.length) {
  console.error('Context check failed:')
  for (const failure of failures) console.error(`- ${failure}`)
  console.error('Split the file, moving separable parts one link away, or raise its budget with a reason. See method/context-map.md.')
  process.exit(1)
}

console.log(`Context check passed for ${checked} file(s).`)
for (const line of raised) console.log(`- Raised: ${line}`)
