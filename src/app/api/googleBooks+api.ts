import { fetch } from "expo/fetch";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q");
  const startIndex = Number(
    new URL(request.url).searchParams.get("startIndex") ?? 0,
  );
  if (!query) {
    return new Response("Missing required query parameter: q", { status: 400 });
  }

  const apiKey = process.env.GOOGLE_BOOKS_API_KEY;
  if (!apiKey) {
    return new Response(
      "Missing required environment variable: GOOGLE_BOOKS_API_KEY",
      { status: 500 },
    );
  }

  const safeStartIndex =
    Number.isInteger(startIndex) && startIndex >= 0 ? startIndex : 0;

  const url =
    `https://www.googleapis.com/books/v1/volumes` +
    `?q=${encodeURIComponent(query)}` +
    "&maxResults=10" +
    `&startIndex=${safeStartIndex}` +
    `&key=${apiKey}`;

  const res = await fetch(url);

  if (!res.ok) {
    return new Response("Failed to fetch data from Google Books API", {
      status: res.status,
    });
  }

  return Response.json(await res.json());
}
