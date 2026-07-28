import { API_MAP, buildTargetUrl } from "../../lib/config";
import { proxy } from "../../lib/proxy";
import { cors } from "../../lib/cors";
import { log } from "../../lib/logger";

export const runtime = "edge";

async function handler(
  req: Request,
  {
    params,
  }: {
    params: Promise<{
      path: string[];
    }>;
  }
) {
  const { path } = await params;

  // 必须至少包含一个路径，例如 /image
  if (!path?.length) {
    return Response.json(
      { error: "Not Found", },
      { status: 404, }
    );
  }
  // CORS 预检请求
  if (req.method === "OPTIONS") {
    const headers = new Headers();

    cors(headers);

    return new Response(null, {
      status: 204,
      headers,
    });
  }

  const [api, ...rest] = path;

  const config = API_MAP[api];

  if (!config) {
    return Response.json(
      { error: `Unknown API: ${api}`, },
      { status: 404, }
    );
  }

  const url = new URL(req.url);

  // config.ts 负责生成最终目标 URL
  const target = buildTargetUrl({
    config: config,
    path: rest,
    search: url.search,
  });

  const start = performance.now();

  try {
    const response = await proxy(req, target);
    cors(response.headers);
    log(
      req,
      target,
      Math.round(performance.now() - start)
    );

    return response;
  } catch (error) {
    console.error("Gateway Error:", error);

    return Response.json(
      { error: "Bad Gateway", },
      { status: 502, }
    );
  }
}

export {
  handler as GET,
  handler as POST,
  handler as PUT,
  handler as PATCH,
  handler as DELETE,
  handler as OPTIONS,
  handler as HEAD,
};
