import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Server-only check for whether a file exists under /public.
 * Used so we only render <Image> for assets that are actually present
 * (e.g. the real profile photo), keeping the console clean and showing
 * the fallback until the file is added.
 */
export function publicAssetExists(publicPath: string): boolean {
  try {
    return existsSync(
      path.join(process.cwd(), "public", publicPath.replace(/^\//, "")),
    );
  } catch {
    return false;
  }
}
