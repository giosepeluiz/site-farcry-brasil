import { NextRequest } from "next/server";
import { TRAILER_DRIVE_IDS } from "@/data/trailers";

// Keep each range response <= 3 MB so Vercel Serverless Functions stay safely under the 4.5 MB limit
const CHUNK_SIZE = 3 * 1024 * 1024;

function getDriveDownloadUrl(driveId: string): string {
  return `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const driveId = TRAILER_DRIVE_IDS[slug];
  if (!driveId) {
    return new Response("Not found", { status: 404 });
  }

  const rangeHeader = request.headers.get("range");
  let start = 0;
  let end = CHUNK_SIZE - 1;

  if (rangeHeader) {
    const match = /^bytes=(\d+)-(\d*)$/i.exec(rangeHeader.trim());
    if (!match) {
      return new Response("Range Not Satisfiable", { status: 416 });
    }
    start = Number(match[1]);
    const requestedEnd = match[2] ? Number(match[2]) : start + CHUNK_SIZE - 1;
    end = Math.min(requestedEnd, start + CHUNK_SIZE - 1);
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || end < start) {
      return new Response("Range Not Satisfiable", { status: 416 });
    }
  }

  const upstream = await fetch(getDriveDownloadUrl(driveId), {
    headers: {
      Range: `bytes=${start}-${end}`,
    },
    redirect: "follow",
  });

  const contentType = upstream.headers.get("content-type") ?? "";
  if (
    (upstream.status !== 206 && upstream.status !== 200) ||
    !contentType.toLowerCase().includes("video/")
  ) {
    return new Response("Upstream trailer stream unavailable", { status: 502 });
  }

  const headers = new Headers();
  headers.set("Content-Type", contentType || "video/mp4");
  headers.set("Accept-Ranges", "bytes");
  headers.set("Cache-Control", "public, max-age=86400, s-maxage=86400");

  const contentRange = upstream.headers.get("content-range");
  if (contentRange) headers.set("Content-Range", contentRange);

  const contentLength = upstream.headers.get("content-length");
  if (contentLength) headers.set("Content-Length", contentLength);

  return new Response(upstream.body, {
    status: upstream.status,
    headers,
  });
}

export async function HEAD(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const driveId = TRAILER_DRIVE_IDS[slug];
  if (!driveId) {
    return new Response(null, { status: 404 });
  }

  const upstream = await fetch(getDriveDownloadUrl(driveId), {
    method: "HEAD",
    redirect: "follow",
  });

  const contentType = upstream.headers.get("content-type") ?? "";
  if (!upstream.ok || !contentType.toLowerCase().includes("video/")) {
    return new Response(null, { status: 502 });
  }

  const headers = new Headers();
  headers.set("Content-Type", contentType || "video/mp4");
  headers.set("Accept-Ranges", "bytes");
  headers.set("Cache-Control", "public, max-age=86400, s-maxage=86400");

  const contentLength = upstream.headers.get("content-length");
  if (contentLength) headers.set("Content-Length", contentLength);

  return new Response(null, {
    status: 200,
    headers,
  });
}
