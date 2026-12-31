/** Sends a new listing to be saved. Throws unless the server confirms it was, so the form never claims more than happened. */
export async function submitListing(listing, photos = []) {
  const r = await fetch('/api/listings', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...listing, photos }), signal: AbortSignal.timeout(photos.length ? 120000 : 15000), // photos take longer on a slow phone
  });
  const answer = await r.json().catch(() => null); // a web page instead of an answer means nothing is there to save it
  if (r.ok && answer?.saved === true) return;
  throw Object.assign(new Error('Listing was not saved'), { errors: answer?.errors, reason: answer?.error });
}

/** Businesses you have approved. An empty list if they can't be reached, so the site still opens. */
export async function approvedListings() {
  try {
    const { listings } = await (await fetch('/api/listings', { signal: AbortSignal.timeout(3000) })).json();
    return Array.isArray(listings) ? listings : [];
  } catch { return []; }
}

/** The approval page's requests. Throws with a message to show; `status` 401 means sign in first. */
export async function admin(path, body) {
  let r, answer;
  try {
    r = await fetch(`/api/admin/${path}`, { ...(body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), signal: AbortSignal.timeout(15000) });
    answer = await r.json();
  } catch { throw new Error('Can’t reach the saved listings. This page works only where the site can save listings.'); }
  if (!r.ok) throw Object.assign(new Error(answer.error || 'That did not work. Please try again.'), { status: r.status });
  return answer;
}
