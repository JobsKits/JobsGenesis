// Match JobsIM's section links and keep the two end stops clear of the sticky bar.
(() => {
  const header = document.querySelector('header')
  const menu = document.querySelector('#sections')
  const toggle = document.querySelector('.nav-toggle')
  const links = Array.from(menu.querySelectorAll('a'))
  const groups = Array.from(document.querySelectorAll('#tools .chip'))
  const search = document.querySelector('#tools input')
  const jump = document.querySelector('.jump')
  const [up, down] = jump.querySelectorAll('a')
  const groupsToggle = document.querySelector('#show-groups')
  const groupMenu = document.querySelector('#flow-groups')
  function openGroups(open) {
    groupsToggle.setAttribute('aria-expanded',String(open))
    groupMenu.hidden = !open
  }
  groupsToggle.onclick = () => openGroups(groupMenu.hidden)
  groupMenu.addEventListener('click', e => {
    if (e.target.closest('button')) expanded(false)
  })
  const narrow = matchMedia('(max-width: 1240px)')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const scroller = document.scrollingElement
  const current = () => links.find(a => a.hash === location.hash)
  function expanded(open) {
    if (!open) openGroups(false)
    toggle.setAttribute('aria-expanded', String(open))
    menu.classList.toggle('expanded', open)
  }
  toggle.onclick = () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true'
    expanded(open)
    if (open) (menu.querySelector('[aria-current]') || links[0]).focus()
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !groupMenu.hidden) {
      openGroups(false)
      groupsToggle.focus()
    } else if (e.key === 'Escape' && menu.classList.contains('expanded')) {
      expanded(false)
      toggle.focus()
    }
  })
  for (const type of ['pointerdown','focusin']) {
    document.addEventListener(type, e => {
      if (!e.target.closest('.flow-shortcuts')) openGroups(false)
      if (!menu.contains(e.target) && !toggle.contains(e.target)) expanded(false)
    })
  }
  narrow.addEventListener('change', () => expanded(false))
  function category(link) {
    if (!link || (link.hash !== '#tools' && !link.hasAttribute('data-category'))) return
    const chip = groups[1 + Number(link.dataset.category ?? -1)]
    if (search.value || chip.getAttribute('aria-pressed') !== 'true') {
      search.value = ''
      chip.click()
    }
  }
  menu.addEventListener('click', event => {
    const link = event.target.closest('a')
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    expanded(false)
    category(link)
  })
  function navigate() {
    const link = current()
    category(link)
    if (link) document.querySelector(link.hash).scrollIntoView()
    update()
  }
  function update() {
    const end = scroller.scrollHeight - scroller.clientHeight
    const pos = scroller.scrollTop
    const focused = document.activeElement
    jump.hidden = end <= 1
    up.hidden = pos <= 1
    down.hidden = pos >= end-1
    if (!jump.hidden && focused === up && up.hidden) down.focus({preventScroll:true})
    if (!jump.hidden && focused === down && down.hidden) up.focus({preventScroll:true})

    const mark = Math.max(header.offsetHeight + 24, .32 * innerHeight)
    let active = null
    for (const link of links) {
      const target = document.querySelector(link.hash)
      if (target.hidden || target.getBoundingClientRect().top > mark) continue
      if (target.matches('.chip') && target.getAttribute('aria-pressed') !== 'true') continue
      if (['#finder-order','#cleanup'].includes(link.hash) && link !== current() && !matchMedia('(max-width:780px)').matches) continue
      active = link
    }
    // Several short panels can share the same row. Preserve the exact anchor after a jump.
    const requested = current()
    if (requested) {
      const section = document.querySelector(requested.hash)
      const top = section.getBoundingClientRect().top
      if (!section.hidden && !section.matches('.chip') && top >= header.offsetHeight-1 && top <= header.offsetHeight+40) {
        active = requested
      }
    }
    if (down.hidden) active = links.at(-1)
    for (const link of links) {
      if (link === active) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    }
  }
  function layout() {
    document.documentElement.style.setProperty('--nav-height', header.offsetHeight+'px')
    update()
  }
  function translate() {
    for (const link of links) {
      // 分类捷径指向筛选按钮，语言工具则有独立的正文标题。
      const target = document.querySelector(link.hash)
      const title = target.matches('.chip') ? target : target.querySelector('h2, h3')
      const label = title.cloneNode(true)
      label.querySelector('output')?.remove()
      link.textContent = label.textContent.trim()
    }
  }
  jump.onclick = event => {
    const a = event.target.closest('a')
    if (!a || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    window.scrollTo({top:a === up ? 0 : scroller.scrollHeight, behavior:reduced.matches?'instant':'smooth'})
  }
  const sizes = new ResizeObserver(layout)
  sizes.observe(header)
  sizes.observe(document.body)
  window.addEventListener('scroll', update, {passive:true})
  window.addEventListener('resize', layout)
  window.addEventListener('hashchange', navigate)
  document.addEventListener('directory-localized', translate)
  document.addEventListener('select-group', update)
  translate()
  layout()
  navigate()
})()
