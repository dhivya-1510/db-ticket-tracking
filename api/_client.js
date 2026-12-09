import {createClient} from 'db-vendo-client'
import {profile as dbnav} from 'db-vendo-client/p/dbnav/index.js'
import {profile as db} from 'db-vendo-client/p/db/index.js'
import {profile as dbweb} from 'db-vendo-client/p/dbweb/index.js'

const UA = 'db-ticket-tracking (github.com/dhivya-1510)'
const clients = [['dbnav', dbnav], ['db', db], ['dbweb', dbweb]].map(([n, p]) => [n, createClient(p, UA)])

// try each DB backend until one works
export async function call(fn) {
  const errors = []
  for (const [name, c] of clients) {
    try { return await fn(c) }
    catch (e) { errors.push(`${name}: ${e.message} ${e.statusCode || e.code || ''}`.trim()) }
  }
  throw new Error(errors.join(' | '))
}

export const send = (res, code, body) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Cache-Control', code === 200 ? 's-maxage=30' : 'no-store')
  res.status(code).json(body)
}
