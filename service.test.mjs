import test from 'node:test'
import assert from 'node:assert/strict'
import {parse} from './parse/index.mjs'
import {readFileSync} from 'node:fs'
const pdfBase64=readFileSync('sample.pdf').toString('base64')
test("both pages",async()=>{
  assert.ok((r=>r.pages[1].text==='Closing date 12 January'&&r.pages[0].text==='Digital Audit')(await parse({pdfBase64, pages:undefined})))
})
test("reverse order",async()=>{
  assert.ok((r=>r.pages[0].page===2&&r.pages[1].page===1)(await parse({pdfBase64, pages:[2,1]})))
})
test("partial",async()=>{
  assert.ok((r=>r.partial&&r.pages.length===1)(await parse({pdfBase64, pages:[2]})))
})
