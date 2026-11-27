/// <reference lib="webworker" />
/* Runs Cactus Compute's Needle 3 (wasm build) off the main thread.
 * Engine and weights come from Cactus's Hugging Face repos at pinned revisions and are
 * checked against pinned SHA-256 hashes before anything is executed. */

const ENGINE = 'https://huggingface.co/Cactus-Compute/cactus/resolve/f4ab2741203a282c6e7b89983de2b5e5b2e805a8/releases/4.1.4/wasm/'
const WEIGHTS = 'https://huggingface.co/Cactus-Compute/needle3/resolve/d6c7d6a2e9655505e0f8e23339356dd1705900eb/needle3.cact'
const SHA = {
  js: '707341e44776ab0eb8dfc8f6a579ed5ac41e2ffc6419a18012f61619a6dfc70c',
  wasm: 'fae56a5aae883224e8b196d2bc2fcd6ba1db5347ed2fcfd733f545775c7d3be0',
  cact: 'c9d915eca282ed42d1a09b143b592adb4cc6744ffe2d294adf5cfc5548170c38',
}
const CACHE = 'needle3-v1'

type Mod = {
  HEAPU8: Uint8Array
  _malloc(n: number): number
  _free(p: number): void
  _cactus_load(p: number, n: bigint): number
  _cactus_init(sys: number, tools: number, index: number): number
  _cactus_complete(text: number, pcm: number, samples: number, maxTokens: number, out: number, cap: number): number
  _cactus_reset(): void
  _cactus_last_error(): number
}

const post = (m: unknown) => (self as unknown as DedicatedWorkerGlobalScope).postMessage(m)
let M: Mod | null = null
let out = 0
const CAP = 65536
const enc = new TextEncoder()
const dec = new TextDecoder()

async function sha256(buf: ArrayBuffer) {
  const h = await crypto.subtle.digest('SHA-256', buf)
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

async function fetchVerified(url: string, hash: string, label: string, weight: number, base: number) {
  let cache: Cache | null = null
  try {
    cache = await caches.open(CACHE)
    const hit = await cache.match(url)
    if (hit) {
      const buf = await hit.arrayBuffer()
      if ((await sha256(buf)) === hash) {
        post({ type: 'progress', value: base + weight, label })
        return buf
      }
    }
  } catch {
    cache = null
  }
  const res = await fetch(url)
  if (!res.ok || !res.body) throw new Error(`${label}: HTTP ${res.status}`)
  const total = Number(res.headers.get('content-length')) || 0
  const reader = res.body.getReader()
  const parts: Uint8Array[] = []
  let got = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    parts.push(value)
    got += value.length
    if (total) post({ type: 'progress', value: base + (got / total) * weight, label })
  }
  const buf = new Uint8Array(got)
  let o = 0
  for (const p of parts) (buf.set(p, o), (o += p.length))
  if ((await sha256(buf.buffer)) !== hash) throw new Error(`${label}: checksum mismatch, refusing to run it`)
  try {
    await cache?.put(url, new Response(buf.slice()))
  } catch {
    /* storage full or blocked: fine, just no cache */
  }
  return buf.buffer
}

const cstr = (v: string) => {
  const b = enc.encode(v)
  const p = M!._malloc(b.length + 1)
  M!.HEAPU8.set(b, p)
  M!.HEAPU8[p + b.length] = 0
  return p
}
const read = (p: number) => {
  let e = p
  while (M!.HEAPU8[e]) e++
  return dec.decode(M!.HEAPU8.subarray(p, e))
}

async function init(system: string, tools: string) {
  const js = await fetchVerified(ENGINE + 'cactus.js', SHA.js, 'engine', 0.02, 0)
  const wasm = await fetchVerified(ENGINE + 'cactus.wasm', SHA.wasm, 'engine', 0.06, 0.02)
  const cact = await fetchVerified(WEIGHTS, SHA.cact, 'Needle 3 weights (35 MB)', 0.9, 0.08)
  // cactus.js is an Emscripten factory exposed as `var createCactus`; verified above.
  const createCactus = new Function(dec.decode(js) + '\n;return createCactus;')() as (o: object) => Promise<Mod>
  M = await createCactus({ wasmBinary: wasm })
  const bytes = new Uint8Array(cact)
  const p = M._malloc(bytes.length)
  M.HEAPU8.set(bytes, p)
  if (M._cactus_load(p, BigInt(bytes.length)) < 0) throw new Error('cactus_load: ' + read(M._cactus_last_error()))
  const today = new Date().toISOString().slice(0, 10)
  if (M._cactus_init(cstr(`date: ${today}; ${system}`), cstr(tools), 0) < 0) throw new Error('cactus_init: ' + read(M._cactus_last_error()))
  out = M._malloc(CAP)
  post({ type: 'ready' })
}

function complete(id: number, text: string) {
  if (!M) throw new Error('not loaded')
  M._cactus_reset() // every question is independent
  const q = cstr(text)
  const rc = M._cactus_complete(q, 0, 0, 256, out, CAP)
  M._free(q)
  const raw = read(out)
  if (rc < 0) throw new Error(raw || read(M._cactus_last_error()) || `cactus_complete ${rc}`)
  post({ type: 'result', id, data: JSON.parse(raw) })
}

self.onmessage = async (e: MessageEvent) => {
  const m = e.data
  try {
    if (m.type === 'init') await init(m.system, m.tools)
    else if (m.type === 'complete') complete(m.id, m.text)
  } catch (err) {
    post({ type: 'error', id: m.id, message: err instanceof Error ? err.message : String(err) })
  }
}
