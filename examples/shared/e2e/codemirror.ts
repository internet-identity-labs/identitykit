import { Locator } from "@playwright/test"

// The playground shows requests/responses in CodeMirror 6 editors. CodeMirror only renders
// the visible part of very long lines (e.g. canister signatures), so the DOM text of
// `.cm-content` can be truncated; read the editor state instead.
type EditorViewHandle = {
  state: { doc: { length: number; toString(): string } }
}
type CodeMirrorContent = HTMLElement & { cmView?: { view?: EditorViewHandle } }

/** Full text of the editor whose `.cm-content` element is `content`. */
export async function readCodeMirror(
  content: Locator,
  options?: { timeout?: number }
): Promise<string> {
  return content.evaluate((el) => {
    const view = (el as CodeMirrorContent).cmView?.view
    return view ? view.state.doc.toString() : (el.textContent ?? "")
  }, options)
}

/** Parsed JSON of the editor, `{}` when it is empty. */
export async function readCodeMirrorJson<T = unknown>(
  content: Locator,
  options?: { timeout?: number }
): Promise<T> {
  const text = await readCodeMirror(content, options)
  return (text.trim() ? JSON.parse(text) : {}) as T
}
