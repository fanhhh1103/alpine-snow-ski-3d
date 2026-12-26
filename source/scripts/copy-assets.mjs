// 模型、贴图、声音和烘焙好的光照只在仓库根目录放一份，开发和构建之前复制到 public/
import { cpSync, mkdirSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('../../', import.meta.url)), to = fileURLToPath(new URL('../public/', import.meta.url))
mkdirSync(join(to, 'assets'), { recursive: true })
for (const f of readdirSync(join(root, 'assets'))) if (f.endsWith('.glb')) cpSync(join(root, 'assets', f), join(to, 'assets', f))
for (const d of ['audio', 'gi', 'materials']) cpSync(join(root, d), join(to, d), { recursive: true })
