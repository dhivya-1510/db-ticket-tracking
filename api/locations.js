import {client, send} from './_client.js'
export default async function handler(req, res) {
  try {
    const q = req.query.query || ''
    const r = await client.locations(q, {results: +(req.query.results || 6), stops: true, addresses: false, poi: false})
    send(res, 200, r.filter(x => x.type === 'stop' || x.type === 'station'))
  } catch (e) { send(res, 502, {error: e.message}) }
}
