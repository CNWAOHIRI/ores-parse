// Ores Tech | Agent Services
import {getDocument} from 'pdfjs-dist/legacy/build/pdf.mjs'
export async function parse({pdfBase64,pages}){
  if(typeof pdfBase64!=='string') throw Error('Supply pdfBase64')
  const bytes=Buffer.from(pdfBase64,'base64')
  if(bytes.length>4194304||bytes.toString('ascii',0,5)!=='%PDF-') throw Error('Invalid PDF')
  const task=getDocument({data:new Uint8Array(bytes),isEvalSupported:false,useSystemFonts:false,verbosity:0})
  try{
    const doc=await task.promise
    const wanted=pages??Array.from({length:Math.min(doc.numPages,20)},(_,i)=>i+1)
    if(!Array.isArray(wanted)||!wanted.length||wanted.length>20||wanted.some(n=>!Number.isInteger(n)||n<1||n>doc.numPages)) throw Error('Invalid pages')
    const results=[]
    for(const n of new Set(wanted)){
      const p=await doc.getPage(n)
      const content=await p.getTextContent()
      const text=content.items.map(i=>(i.str||'')+(i.hasEOL?'\n':' ')).join('').trim()
      results.push({page:n,text,empty:!text})
      p.cleanup()
    }
    return {totalPages:doc.numPages,pages:results,partial:results.length<doc.numPages}
  }finally{await task.destroy()}
}
