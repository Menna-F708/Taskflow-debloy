 // Vercel entry point: every request is rewritten here (see vercel.json).
import server from "../server.js";

export default function handler(req, res) {
  // Put the original path back before Express reads it.
  const url = new URL(req.url, "http://internal");
  const path = url.searchParams.get("__path");

  if (path !== null) {
    url.searchParams.delete("__path");
    req.url = `/${path}${url.search}`;
  }

  return server(req, res);
}