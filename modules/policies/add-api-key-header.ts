import { ZuploRequest, ZuploContext } from "@zuplo/runtime";

/**
 * Custom policy that copies the Bearer token to X-API-Key header
 * so Blockmail's verify endpoint can read it.
 */
export async function addApiKeyHeader(
  request: ZuploRequest,
  context: ZuploContext
) {
  const authHeader = request.headers.get("Authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const key = authHeader.substring(7);
    request.headers.set("X-API-Key", key);
  }
  return request;
}
