import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";

/** Invalidates cached public content immediately after an admin change. */
export function refreshPublic(...tags: string[]) {
  tags.forEach((t) => revalidateTag(t));
  revalidatePath("/", "layout");
}
