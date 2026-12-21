const DRIVE_FILE_ID_RE = /^[a-zA-Z0-9_-]{10,120}$/;

function isAllowedOrigin(origin, requestOrigin) {
  if (!origin) return false;
  if (origin === requestOrigin) return true;
  if (/^https:\/\/([a-z0-9-]+\.)?e-jataka\.pages\.dev$/i.test(origin)) return true;
  if (/^https:\/\/(www\.)?ejataka\.(com|in|org)$/i.test(origin)) return true;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return true;
  return false;
}

function buildCorsHeaders(request, requestOrigin) {
  const origin = request.headers.get("Origin");
  if (origin && isAllowedOrigin(origin, requestOrigin)) {
    return {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      Vary: "Origin",
    };
  }
  return { Vary: "Origin" };
}

export async function onRequestOptions(context) {
  const url = new URL(context.request.url);
  const origin = context.request.headers.get("Origin");
  if (origin && !isAllowedOrigin(origin, url.origin)) {
    return new Response(null, { status: 403 });
  }
  return new Response(null, {
    status: 204,
    headers: buildCorsHeaders(context.request, url.origin),
  });
}

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const origin = context.request.headers.get("Origin");
  if (origin && !isAllowedOrigin(origin, url.origin)) {
    return new Response(JSON.stringify({ error: "Origin not allowed." }), {
      status: 403,
      headers: { "Content-Type": "application/json; charset=utf-8", Vary: "Origin" },
    });
  }

  const corsHeaders = buildCorsHeaders(context.request, url.origin);
  const fileId = (url.searchParams.get("id") || "").trim();

  if (!DRIVE_FILE_ID_RE.test(fileId)) {
    return new Response(
      JSON.stringify({ error: "Invalid or missing Google Drive file ID." }),
      {
        status: 400,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          ...corsHeaders,
        },
      },
    );
  }

  const downloadUrl = `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`;

  try {
    const upstream = await fetch(downloadUrl, {
      redirect: "follow",
      headers: {
        "User-Agent": "e-Jataka-Profile-Importer/1.0",
        Accept: "application/json, text/plain, */*",
      },
    });

    if (!upstream.ok) {
      return new Response(
        JSON.stringify({
          error: `Google Drive returned ${upstream.status} ${upstream.statusText}. Make sure the file is shared as "Anyone with the link".`,
        }),
        {
          status: upstream.status === 404 ? 404 : 502,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            ...corsHeaders,
          },
        },
      );
    }

    const text = await upstream.text();
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      return new Response(
        JSON.stringify({
          error: "Google Drive did not return valid JSON. Make sure the file is shared as \"Anyone with the link\" and is a valid .json profile.",
        }),
        {
          status: 422,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            ...corsHeaders,
          },
        },
      );
    }

    return new Response(JSON.stringify(parsed), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        ...corsHeaders,
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : "Failed to fetch from Google Drive.",
      }),
      {
        status: 502,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          ...corsHeaders,
        },
      },
    );
  }
}
