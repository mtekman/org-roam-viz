// SPDX-License-Identifier: AGPL-3.0-or-later

import esbuild from 'esbuild'
import { singleHtmlPlugin } from 'esbuild-single-html'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const publishFolder = resolve(process.argv[2] || 'public')
mkdirSync(publishFolder, { recursive: true })

await esbuild.build({
  entryPoints: ['build/index.html'],
  outfile: resolve(publishFolder, 'index.html'),
  bundle: true,
  minify: true,
  plugins: [singleHtmlPlugin()],
})
