export async function POST(request: Request) {
  const { name, email, company } = await request.json();

  if (!name || !email) {
    return Response.json({ error: "name and email required" }, { status: 400 });
  }

  const sheetUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (!sheetUrl) {
    console.error("GOOGLE_SHEETS_WEBHOOK_URL not set");
    return Response.json({ error: "server config error" }, { status: 500 });
  }

  const res = await fetch(sheetUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      email,
      company: company || "",
      timestamp: new Date().toISOString(),
    }),
  });

  if (!res.ok) {
    return Response.json({ error: "failed to save" }, { status: 500 });
  }

  return Response.json({ ok: true });
}
