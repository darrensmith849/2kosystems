import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Serves the video files in public/media with byte-range support.
 *
 * Cloudflare's static-asset layer ignores `Range` and always sends the whole
 * file. Chrome copes, but Safari on iPhone, iPad and Mac will not play an MP4
 * unless the server answers range requests with 206 Partial Content. So videos
 * are linked as /video/<file>, which this route serves from the asset store in
 * slices. Only files listed here are served.
 */
const VIDEOS: Record<string, string> = {
  "sigmafy-for-donaldson.mp4": "video/mp4",
  "sigmafy-for-continental.mp4": "video/mp4",
};

type Assets = { fetch: (input: Request | string | URL) => Promise<Response> };

async function loadAsset(request: Request, file: string): Promise<Response> {
  const url = new URL(`/media/${file}`, request.url);
  let assets: Assets | undefined;
  try {
    assets = (getCloudflareContext().env as { ASSETS?: Assets }).ASSETS;
  } catch {
    assets = undefined;
  }
  return assets ? assets.fetch(url) : fetch(url);
}

function parseRange(header: string | null, size: number): { start: number; end: number } | null | "invalid" {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (match[1] === "" && match[2] === "")) return "invalid";
  let start: number;
  let end: number;
  if (match[1] === "") {
    start = Math.max(0, size - Number(match[2]));
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] === "" ? size - 1 : Math.min(Number(match[2]), size - 1);
  }
  if (start > end || start >= size) return "invalid";
  return { start, end };
}

async function serve(request: Request, file: string, withBody: boolean): Promise<Response> {
  const type = VIDEOS[file];
  if (!type) return new Response("Not found", { status: 404 });

  const asset = await loadAsset(request, file);
  if (!asset.ok) return new Response("Not found", { status: 404 });

  const bytes = await asset.arrayBuffer();
  const size = bytes.byteLength;
  const headers = new Headers({
    "Content-Type": type,
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex",
  });

  const range = parseRange(request.headers.get("range"), size);
  if (range === "invalid") {
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  if (range) {
    headers.set("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
    headers.set("Content-Length", String(range.end - range.start + 1));
    return new Response(withBody ? bytes.slice(range.start, range.end + 1) : null, { status: 206, headers });
  }
  headers.set("Content-Length", String(size));
  return new Response(withBody ? bytes : null, { status: 200, headers });
}

export async function GET(request: Request, { params }: { params: Promise<{ file: string }> }): Promise<Response> {
  return serve(request, (await params).file, true);
}

export async function HEAD(request: Request, { params }: { params: Promise<{ file: string }> }): Promise<Response> {
  return serve(request, (await params).file, false);
}
