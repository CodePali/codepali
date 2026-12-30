import { contact } from "@/lib/constants";
import { parseEnquiry } from "@/lib/enquiry";

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return Response.json({ error: "invalid-request" }, { status: 400 });
  }

  // Hidden field that people never see. Bots that fill it in get a normal
  // looking response, and nothing is sent.
  if (data.get("company_url")) {
    return Response.json({ ok: true });
  }

  const { enquiry, errors, valid } = parseEnquiry(data);
  if (!valid) {
    return Response.json({ errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set, enquiry not sent.");
    return Response.json({ error: "not-sent" }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.CONTACT_FROM_EMAIL ||
          "CodePali website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL || contact.email],
        reply_to: enquiry.email,
        subject: `New enquiry from ${enquiry.name}`,
        text: `Name: ${enquiry.name}\nEmail: ${enquiry.email}\n\n${enquiry.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(
        `Contact form: Resend returned ${response.status}.`,
        await response.text(),
      );
      return Response.json({ error: "not-sent" }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form: could not reach Resend.", error);
    return Response.json({ error: "not-sent" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
