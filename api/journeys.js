import {call, send} from './_client.js'
export default async function handler(req, res) {
  try {
    const q = req.query
    const opt = {
      departure: q.departure ? new Date(q.departure) : new Date(),
      results: +(q.results || 6),
      stopovers: false,
      tickets: true,
    }
    if (q.via) opt.via = q.via
    if (q.nationalExpress === 'false' || q.national === 'false') {
      opt.products = {nationalExpress: false, national: false}
    }
    const r = await call(c => c.journeys(q.from, q.to, opt))
    send(res, 200, {journeys: r.journeys || []})
  } catch (e) { send(res, 502, {error: e.message}) }
}
