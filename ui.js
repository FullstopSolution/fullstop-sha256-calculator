const input=document.querySelector('#value')
const out=document.querySelector('output')
const form=document.querySelector('form')
const saveLink=document.querySelector('#save')
let revision=0
function reset(){
  revision++
  out.replaceChildren()
  if(saveLink)saveLink.hidden=true
}
form.oninput=reset

form.onsubmit=async event=>{
  event.preventDefault()
  reset()
  const current=revision
  try{
    const file=document.querySelector('#file').files[0]
    if(file.size>67108864)throw Error('Choose a file up to 64 MiB.')
    const expected=input.value
    const hash=await digest(await file.arrayBuffer())
    if(current!==revision)return
    out.textContent=compare(hash,expected)+' • '+file.name+' — '+hash
  }catch(error){out.textContent=error.message}
}
