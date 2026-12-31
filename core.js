async function digest(bytes){
  const hash=await crypto.subtle.digest('SHA-256',bytes)
  return Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')
}
function compare(hash,value){
  const expected=value.trim().toLowerCase()
  if(!expected)return 'Checksum ready'
  if(!/^[a-f0-9]{64}$/.test(expected))throw Error('Enter all 64 hexadecimal characters.')
  return hash===expected?'Match':'Mismatch'
}
