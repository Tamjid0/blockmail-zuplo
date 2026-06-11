import { ZuploRequest, ZuploContext, environment } from "@zuplo/runtime";

/**
 * Adds a shared secret header to requests forwarded to the backend.
 * The backend uses this to verify the request actually came through Zuplo.
 */
export async function addBlockmailSecret(
  request: ZuploRequest,
  context: ZuploContext
) {
  request.headers.set("x-blockmail-secret", environment.BLOCKMAIL_SECRET ?? "");
  return request;
}
