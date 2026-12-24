const $ = selector => document.querySelector(selector)
const root = document.documentElement
const input = $('#tools input')
const cards = Array.from(document.querySelectorAll('.item'))
const projects = Array.from(document.querySelectorAll('[data-project]'))
const items = [...cards,...projects]
const lexicon = JSON.parse($('#lexicon').textContent)
const actionCount = document.querySelectorAll('[data-action]').length
const projectNames = new Map(projects.map(row=>[row.querySelector('th').textContent.toLowerCase(),row]))
// Keep searches for menu labels working when the visitor switches language.
const projectIndexes = new Map(projects.map(row=>{
  const keywords = [row.querySelector('th').textContent,row.dataset.search,'MacOS WindowsOS Finder Explorer']
  const marker = row.querySelector('td')
  // Localized exclusion notices (for example, Android) are not positive project markers.
  if(!marker.querySelector('[data-term]'))keywords.push(marker.textContent)
  const actions = Array.from(row.querySelectorAll('[data-action]'))
  for(const action of actions)keywords.push(action.dataset.action)
  const names = row.querySelectorAll('[data-action] [data-term]')
  for(const [, , ,groups,terms] of Object.values(lexicon)){
    keywords.push(groups.split('|')[row.dataset.group],terms.title)
    for(const name of names)keywords.push(terms[name.dataset.term])
  }
  return [row,keywords.join(' ').toLowerCase()]
}))
const buttons = Array.from(document.querySelectorAll('.chip'))
const theme = $('#theme'), language = $('#language')
const media = matchMedia('(prefers-color-scheme: dark)')
const key = id => document.body.dataset.model + '.' + id
function restore(menu) {
  try { menu.value = localStorage.getItem(key(menu.id)) || 'auto' } catch {}
  if (!menu.value) {
    menu.value='auto'
    if (menu===theme) {
      try { localStorage.setItem(key(menu.id),menu.value) } catch {}
    }
  }
}
function applyTheme() {
  root.toggleAttribute('data-dark', theme.value==='dark'||(theme.value==='auto'&&media.matches))
  root.dataset.theme=theme.value
}
function filter() {
  const active = buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true')-1
  const query = input.value.trim().toLowerCase()
  const tokens = query.split(/\s+/)
  // Match the language first. "Go" is part of "Cargo", and C and C++ have separate menus.
  const project = projectNames.get(tokens.find(word=>projectNames.has(word)))
  let count=0
  for (const el of items) {
    const hit = active<0 || Number(el.dataset.group)===active
    const index = projectIndexes.get(el)
    const match = index
      ? tokens.every(word=>index.includes(word))
      : (el.textContent+' '+el.dataset.search).toLowerCase().includes(query)
    el.hidden = !hit || !match || (project!==undefined && el!==project)
    if(!el.hidden)count++
  }
  $('.entries').hidden = !cards.some(el=>!el.hidden)
  $('#languages').hidden = !projects.some(el=>!el.hidden)
  $('output').textContent = String(count).padStart(2,'0')+' / '+items.length
  $('#empty').hidden = !!count
  $('.selected-label').textContent = buttons[active+1].textContent
  document.dispatchEvent(new CustomEvent('select-group',{detail:active}))
}
buttons.forEach(btn=>btn.onclick=()=>{
  for(const other of buttons) other.setAttribute('aria-pressed',String(btn===other))
  filter()
})
function localize() {
  const langs=language.value==='auto' ? navigator.languages : [language.value]
  const lang=langs.map(s=>/^zh-(tw|hk|mo|hant)/i.test(s)?'tw':s.split('-')[0]).find(k=>Object.hasOwn(lexicon,k))||'en'
  const [headline,intro,labels,groups,terms]=lexicon[lang]
  const words=labels.split('|')
  root.lang=lang==='tw'?'zh-Hant':lang==='zh'?'zh-Hans':lang
  $('.lead').replaceChildren()
  const parts=headline.split('\n')
  $('.lead').append(parts[0])
  if(parts.length>1){
    const span=document.createElement('span')
    span.textContent=parts[1]
    $('.lead').append(document.createElement('br'),span)
  }
  $('#summary').textContent=intro
  for(const el of document.querySelectorAll('[data-word]'))el.textContent=words[el.dataset.word]
  for(const el of document.querySelectorAll('[data-label]')) {
    const text=words[el.dataset.label]
    el.setAttribute('aria-label',text)
    el.title=text
  }
  input.placeholder=words[3]
  language.options[0].textContent='🌐 '+words[11]
  buttons.slice(1).forEach((b,i)=>b.textContent=groups.split('|')[i])
  for(const el of cards)el.querySelector('p').textContent=el.dataset[lang==='zh'||lang==='tw'?'zh':'alt']
  for(const el of document.querySelectorAll('[data-term]'))el.textContent=terms[el.dataset.term].replace('{count}',actionCount)
  for(const el of document.querySelectorAll('[data-copy]')) el.textContent=el.dataset[lang==='zh'||lang==='tw'?'zh':'en']
  filter()
  document.dispatchEvent(new Event('directory-localized'))
}
for(const menu of [theme,language]){
  restore(menu)
  menu.onchange=()=>{
    try { localStorage.setItem(key(menu.id),menu.value) } catch {}
    if(menu===theme)applyTheme()
    else localize()
  }
}
media.addEventListener('change',applyTheme)
window.addEventListener('languagechange',localize)
input.oninput=filter
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.matches('input,textarea,select')&&!document.querySelector('dialog[open]')){
    e.preventDefault()
    input.focus()
  }
  if(e.key==='Escape'&&e.target===input){input.value='';filter()}
})
applyTheme()
localize()

// Keep unpublished tools readable on the website and link to their source in a local checkout.
const localCheckout = location.protocol === 'file:' && new URL('.',location.href).pathname.endsWith('/'+encodeURIComponent('官网')+'/')
const guide = $('#feature-guide')
for (const control of document.querySelectorAll('[data-local]')) {
  control.addEventListener('click', () => {
    const card = control.closest('.item')
    const prompt = card.querySelector('template').content.querySelector('p')
    guide.querySelector('strong').textContent = control.textContent
    guide.querySelector('h3').textContent = card.querySelector('h3').textContent
    guide.querySelector('p').textContent = prompt.dataset[root.lang.startsWith('zh')?'zh':'en']
    const link = guide.querySelector('a')
    link.hidden = !localCheckout
    if (!link.hidden) link.href = control.dataset.local
    guide.showModal()
  })
}
guide.addEventListener('click', event => {
  if (event.target !== guide) return
  const box = guide.getBoundingClientRect()
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) guide.close()
})

function setupGallery() {
  const gallery = $('.gallery')
  const viewer = gallery.querySelector('.gallery-view')
  const slides = [...viewer.querySelectorAll('a')]
  const list = gallery.querySelector('.gallery-list')
  const toggle = gallery.querySelector('.playback')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let current = 0, playing = !reduced.matches, visible = false, hover = false, timer
  const tabs = slides.map((slide, index) => {
    const tab = document.createElement('button')
    const img = slide.querySelector('img')
    const thumb = document.createElement('img')
    thumb.alt = ''
    thumb.src = img.getAttribute('src')
    tab.append(thumb, document.createElement('span'))
    tab.onclick = () => move(index)
    list.append(tab)
    img.draggable = slide.draggable = false
    return tab
  })
  function schedule() {
    clearTimeout(timer)
    const active = playing && visible && !document.hidden && !hover && !guide.open
    if (active) timer = setTimeout(() => show(current+1), 6000)
    viewer.setAttribute('aria-live',active?'off':'polite')
    toggle.setAttribute('aria-label',toggle.querySelector(playing?'.pause':'.play').getAttribute('aria-label'))
    toggle.title = toggle.getAttribute('aria-label')
    toggle.querySelector('.pause').hidden = !playing
    toggle.querySelector('.play').hidden = playing
  }
  function show(index) {
    const before = current
    current = (index+slides.length)%slides.length
    slides.forEach((slide,i) => {
      slide.hidden = i !== current
      tabs[i].setAttribute('aria-current',String(i === current))
    })
    gallery.querySelector('.counter').textContent = String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')
    if (current !== before && !reduced.matches) {
      slides[current].animate([{opacity:.25,transform:'translateX('+(index>before?12:-12)+'px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'})
    }
    schedule()
  }
  function move(index) {
    playing = false
    show(index)
  }
  const update = () => {
    slides.forEach((slide,i) => {
      const labels = slide.querySelector('.panel-caption').firstElementChild.children
      const text = Array.from(labels,el=>el.textContent)
      tabs[i].setAttribute('aria-label', text.join(' · '))
      const small = document.createElement('small')
      small.textContent = text[1]
      tabs[i].querySelector('span').replaceChildren(text[0],small)
    })
    schedule()
  }
  gallery.querySelector('.prev').onclick = () => move(current-1)
  gallery.querySelector('.next').onclick = () => move(current+1)
  toggle.onclick = () => { playing = !playing; schedule() }
  gallery.addEventListener('keydown',event => {
    const targets = {ArrowRight:current+1, ArrowLeft:current-1, Home:0, End:slides.length-1}
    if (!Object.hasOwn(targets,event.key)) return
    event.preventDefault()
    move(targets[event.key])
    if (list.contains(event.target)) tabs[current].focus({preventScroll:true})
    if (viewer.contains(event.target)) slides[current].focus({preventScroll:true})
  })
  let start, suppress = false
  viewer.addEventListener('pointerdown',event => {
    if (!event.isPrimary || event.button!==0) return
    suppress = false
    start = event
    event.target.setPointerCapture(event.pointerId)
  })
  viewer.addEventListener('pointerup',event => {
    if (!start || start.pointerId !== event.pointerId) return
    const dx = event.clientX-start.clientX, dy = event.clientY-start.clientY
    start = null
    if (Math.abs(dx) <= Math.max(38,Math.abs(dy)*1.25)) return
    suppress = true
    move(current + (dx<0?1:-1))
  })
  viewer.addEventListener('pointercancel',()=>{start=null})
  viewer.addEventListener('click',event=>{if(suppress && event.detail)event.preventDefault(); suppress=false},true)
  viewer.addEventListener('pointerenter',e=>{hover=e.pointerType==='mouse';schedule()})
  viewer.addEventListener('pointerleave',()=>{hover=false;schedule()})
  gallery.addEventListener('focusin',e=>{if(e.target!==toggle){playing=false;schedule()}})
  document.addEventListener('visibilitychange',schedule)
  new MutationObserver(schedule).observe(guide,{attributes:true,attributeFilter:['open']})
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.15}).observe(gallery)
  reduced.addEventListener('change',()=>{playing=false;schedule()})
  document.addEventListener('directory-localized',update)
  show(0)
  update()
}
setupGallery()
