export async function proxy(
  req: Request,
  target: string
): Promise<Response> {
  return fetch(target, {
    method: req.method,
    headers: req.headers,
    body:
      req.method === "GET" || req.method === "HEAD"
        ? undefined
        : req.body,
  });
}