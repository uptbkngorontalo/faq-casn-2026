function el(tag, props, ...kids){const n=Object.assign(document.createElement(tag),props||{});n.append(...kids);return n}
// teks biasa -> node; URL https menjadi tautan (tanpa innerHTML)
function linkify(text){return String(text).split(/(https:\/\/[^\s]+[^\s.,)])/).map((p,i)=>i%2?el('a',{href:p,textContent:p,target:'_blank',rel:'noopener'}):p)}
