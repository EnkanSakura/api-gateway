export interface ApiConfig {
  /**
   * 域名前缀
   * 例如：https://image-api.xxx.com/api/v1
   * service="image-api"
   */
  service: string;

  /**
   * 后端固定路径
   * 例如：https://image-api.xxx.com/api/v1
   * basePath="/api/v1"
   */
  basePath?: string;

  /**
   * 是否需要鉴权
   */
  auth?: boolean;

  /**
   * 是否开启限流
   */
  rateLimit?: boolean;
}

const PROTOCOL = process.env.API_PROTOCOL ?? "https";
const DOMAIN = process.env.API_DOMAIN;

if (!DOMAIN) {
  throw new Error("Missing environment variable: API_DOMAIN");
}

/**
 * 所有 API 配置
 */
export const API_MAP: Record<string, ApiConfig> = {
  img2webp: {
    service: "img2webp-api",
    basePath: "/api/img2webp",
    auth: true
  },
};

/**
 * 根据 API 名称生成目标域名
 */
/**
 * 构建目标 URL
 */
export function buildTargetUrl({
  config,
  path,
  search,
}: {
  config: ApiConfig;
  path: string[];
  search: string;
}): string {
  const pathname = path
    .filter(Boolean)
    .map(encodeURIComponent)
    .join("/");

  return `${PROTOCOL}://${config.service}.${DOMAIN}${config.basePath ?? ""}${
    pathname ? `/${pathname}` : ""
  }${search}`;
}
