/** Sends a new listing to be saved. Throws unless the server confirms it was, so the form never claims more than happened. */
export async function submitListing(listing) {
  const r = await fetch('/api/listings', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(listing), signal: AbortSignal.timeout(15000),
  });
  const answer = await r.json().catch(() => null); // a web page instead of an answer means nothing is there to save it
  if (r.ok && answer?.saved === true) return;
  throw Object.assign(new Error('Listing was not saved'), { errors: answer?.errors });
}
