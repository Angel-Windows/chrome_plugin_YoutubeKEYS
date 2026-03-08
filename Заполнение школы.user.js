// ==UserScript==
// @name Google Form Autofill Panel
// @namespace OrangeMonkey Scripts
// @match https://docs.google.com/forms/*
// @grant none
// ==/UserScript==

function fillInput(input, value){
  if(!input) return

  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    'value'
  ).set

  setter.call(input, value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
}
function fillTextarea(selector, value){
  const el = document.querySelector(selector)
  if(!el) return

  const setter = Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(el),
    'value'
  ).set

  setter.call(el, value)
  el.dispatchEvent(new Event('input', { bubbles: true }))
}
function createPanel(){

  const panel = document.createElement('div')
  panel.style.position = 'fixed'
  panel.style.top = '20px'
  panel.style.right = '20px'
  panel.style.zIndex = '9999'
  panel.style.background = 'white'
  panel.style.padding = '12px'
  panel.style.border = '1px solid #ccc'
  panel.style.borderRadius = '10px'
  panel.style.width = '220px'
  panel.style.boxShadow = '0 0 10px rgba(0,0,0,0.2)'

  panel.innerHTML = `
    <textarea id="gf_autofill_text" style="width:100%;height:120px"></textarea>
    <button id="gf_autofill_btn" style="width:100%;margin-top:8px">
      Заполнить
    </button>
  `

  document.body.appendChild(panel)

  document.getElementById('gf_autofill_btn').onclick = () => {

    const text = document.getElementById('gf_autofill_text').value
    const lines = text.split('\n')

    const mapIndex = [1, 3]

    const inputs = document.querySelectorAll('.whsOnd.zHQkBf')
	const textareas = document.querySelector('.KHxj8b.tL9Q4c')
    const name = 'Сергей Нікітченко'
    const theme = 'Web-программирование (HTML+CSS+JS)'

    fillInput(inputs[0], name)
    fillInput(inputs[2], theme)


    lines.forEach(line => {
		
      const match = line.match(/^(\d+)\.(.*)$/)
  
      if(!match) return
   	
      const num = parseInt(match[1])
      const value = match[2].trim()
		
      if(num != 3) {
         const inputPosition = mapIndex[num-1]
        if(inputPosition !== undefined){
          fillInput(inputs[inputPosition], value)
        }

      }
      else {
        fillTextarea('.KHxj8b.tL9Q4c', value)
      }
      
    })
  }
}

setTimeout(createPanel, 500)
