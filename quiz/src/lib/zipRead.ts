// Reading a ZIP in the browser: the entries a caller names, stored or
// deflated (the two methods every ZIP tool writes), through the central
// directory. The inflating is the browser's own DecompressionStream, so no
// library rides in the bundle. Used to read LinkedIn's data export
// (lib/resume.ts), which arrives as one ZIP of CSV files.

export interface ZipFile { name: string; data: Uint8Array }

const u16 = (b: Uint8Array, at: number) => b[at] | (b[at + 1] << 8)
const u32 = (b: Uint8Array, at: number) => (b[at] | (b[at + 1] << 8) | (b[at + 2] << 16) | (b[at + 3] << 24)) >>> 0

async function inflateRaw(data: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([data as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
  return new Uint8Array(await new Response(stream).arrayBuffer())
}

/** Whether the bytes start like a ZIP (a local file header). */
export function isZip(bytes: Uint8Array): boolean {
  return bytes.length >= 4 && u32(bytes, 0) === 0x04034b50
}

/**
 * The entries whose name `want` accepts (every entry with none), read in
 * order. A ZIP with no end record, or an entry in a method other than stored
 * or deflated, throws.
 */
export async function readZip(bytes: Uint8Array, want: (name: string) => boolean = () => true): Promise<ZipFile[]> {
  // The end of central directory record: its signature, searched from the end past any comment.
  let end = -1
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 22 - 0xffff); i--) {
    if (u32(bytes, i) === 0x06054b50) { end = i; break }
  }
  if (end < 0) throw new Error('Not a ZIP file')
  const count = u16(bytes, end + 10)
  let at = u32(bytes, end + 16)
  const out: ZipFile[] = []
  const decoder = new TextDecoder()
  for (let n = 0; n < count; n++) {
    if (u32(bytes, at) !== 0x02014b50) throw new Error('The ZIP file is damaged')
    const method = u16(bytes, at + 10)
    const size = u32(bytes, at + 20)
    const nameLen = u16(bytes, at + 28)
    const extraLen = u16(bytes, at + 30)
    const commentLen = u16(bytes, at + 32)
    const local = u32(bytes, at + 42)
    const name = decoder.decode(bytes.subarray(at + 46, at + 46 + nameLen))
    at += 46 + nameLen + extraLen + commentLen
    if (name.endsWith('/') || !want(name)) continue
    const start = local + 30 + u16(bytes, local + 26) + u16(bytes, local + 28)
    const raw = bytes.subarray(start, start + size)
    if (method === 0) out.push({ name, data: raw.slice() })
    else if (method === 8) out.push({ name, data: await inflateRaw(raw) })
    else throw new Error(`${name} is compressed in a way this can't read`)
  }
  return out
}
