# Ores Tech · Parse

Extract text from selected PDF pages. Scans require separate OCR.

## Local tests

Use Node.js 24 and npm.

```sh
npm ci
npm test
```

Run this example from the repository root in an ES module.

```js
import {parse} from './parse/index.mjs'
import {readFileSync} from 'node:fs'
const pdfBase64=readFileSync('sample.pdf').toString('base64')
console.log(await parse({pdfBase64}))
```

---
Built by **Ores Tech** · Agent Services
