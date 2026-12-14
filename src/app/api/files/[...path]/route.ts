// Serves course documents from private-files/ to logged-in members who have access.
// Put files in a folder named after the product: private-files/lca/..., private-files/toolkit/..., etc.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { accessTo } from "@/lib/access";

const TYPES: Record<string, string> = { ".pdf": "application/pdf", ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document", ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation", ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" };

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const parts = (await params).path;
  const user = await getUser();
  if (!user) return NextResponse.json({ error: "Please log in" }, { status: 401 });
  const product = parts[0];
  if (!(await accessTo(user.id, product))) return NextResponse.json({ error: "No access" }, { status: 403 });
  const root = path.join(process.cwd(), "private-files");
  const file = path.join(root, ...parts);
  if (!file.startsWith(root + path.sep)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  try {
    const data = await readFile(file);
    return new NextResponse(data, { headers: { "Content-Type": TYPES[path.extname(file).toLowerCase()] ?? "application/octet-stream", "Content-Disposition": `inline; filename="${path.basename(file)}"`, "Cache-Control": "private, no-store" } });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
