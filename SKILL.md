---
name: ores-parse
description: Extract text from selected PDF pages for document processing. Use when this task is requested.
---

# Ores Tech · ores-parse

Supply pdfBase64 and optional one-based pages. Flag empty pages for OCR.

Use Node.js 24 from the repository root. Review the code and run npm ci and npm test before use. Adapt this ES module example to the requested input.

```js
import {parse} from './parse/index.mjs'
import {readFileSync} from 'node:fs'
const pdfBase64=readFileSync('sample.pdf').toString('base64')
console.log(await parse({pdfBase64}))
```

Source: https://github.com/CNWAOHIRI/ores-parse
