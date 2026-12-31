const LIMIT = 10_000; // bytes; a full listing without photos is under 3,000

/** Answers in JSON and tells browsers not to keep a copy */
export function answer(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

/** The JSON that was sent, or the status to refuse it with. Asking for JSON also stops other sites' forms posting here. */
export async function readJson(req, limit = LIMIT) {
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return { refuse: 415 };
  let size = 0;
  const parts = [];
  for await (const part of req) {
    size += part.length;
    if (size <= limit) parts.push(part); // read the rest but don't keep it, so the sender still gets an answer
  }
  if (size > limit) return { refuse: 413 };
  try { return { data: JSON.parse(Buffer.concat(parts).toString('utf8')) }; } catch { return { refuse: 400 }; }
}
