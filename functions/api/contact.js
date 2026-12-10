// Pages Function: POST /api/contact
// Validates a contact message and returns a reference. Nothing is stored.
export async function onRequestPost(context) {
  let data;
  try {
    data = await context.request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }
  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const message = String(data.message || "").trim();

  if (name.length < 2 || name.length > 80) return json({ error: "Please give a name between 2 and 80 characters." }, 400);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email) || email.length > 120) return json({ error: "That e-mail address does not look valid." }, 400);
  if (message.length < 10 || message.length > 4000) return json({ error: "Please write a message between 10 and 4000 characters." }, 400);

  const stamp = new Date();
  const reference = "SH-" + stamp.toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  return json({
    ok: true,
    reference,
    checked_at: stamp.toISOString().replace("T", " ").slice(0, 16) + " UTC",
    reply_to: "sales@souini.online",
  });
}

export async function onRequestGet() {
  return json({ error: "Use POST" }, 405);
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}
