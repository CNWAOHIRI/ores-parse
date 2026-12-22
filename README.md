# Ores Tech · Parse

<!-- ores-discovery-v1 -->
Ores Tech · Extract text from selected PDF pages for document processing

**Access** · Node.js module · [Agent instructions](SKILL.md) · [Ores Tech service catalog](https://github.com/CNWAOHIRI/ores-agent-pilot/blob/main/catalog.json)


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
