import {createClient} from 'db-vendo-client'
import {profile as dbnav} from 'db-vendo-client/p/dbnav/index.js'
export const client = createClient(dbnav, 'db-ticket-tracking (github.com/dhivya-1510)')
export const send = (res, code, body) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Cache-Control', 's-maxage=30')
  res.status(code).json(body)
}
