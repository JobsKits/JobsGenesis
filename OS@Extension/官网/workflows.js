// Flow descriptions come from the two installation catalogs. No script runs on this page.
(() => {
  const labels = {
    zh:'脚本工作流|安装说明|导航|全部分组|搜索功能、脚本或命令|功能脚本|没有匹配的脚本，请更换分组或搜索词。|缩小|复位|放大|全屏|退出全屏|滚轮缩放 · 拖动平移 · 0 复位|实现文件|正在绘制流程图…|流程图加载失败，可展开 Mermaid 查看步骤。|重试|是|否',
    tw:'腳本工作流程|安裝說明|導覽|全部群組|搜尋功能、腳本或指令|功能腳本|沒有符合的腳本，請更換群組或搜尋詞。|縮小|重設|放大|全螢幕|退出全螢幕|滾輪縮放 · 拖曳平移 · 0 重設|實作檔案|正在繪製流程圖…|無法載入流程圖，可展開 Mermaid 查看步驟。|重試|是|否',
    en:'Script workflows|Installation|Navigation|All groups|Search actions, scripts or commands|Scripts|No matching scripts. Try another group or search.|Zoom out|Reset|Zoom in|Full screen|Exit full screen|Scroll to zoom · Drag to pan · 0 to reset|Source file|Drawing flowchart…|Chart unavailable. Expand Mermaid to read the steps.|Retry|Yes|No',
    ja:'スクリプトの流れ|インストール|ナビゲーション|すべてのグループ|機能・スクリプト・コマンドを検索|スクリプト|一致するスクリプトがありません。|縮小|リセット|拡大|全画面|全画面を終了|ホイールで拡大縮小 · ドラッグで移動 · 0 でリセット|ソース|描画中…|図を表示できません。Mermaid を開いてください。|再試行|はい|いいえ',
    fr:'Flux des scripts|Installation|Navigation|Tous les groupes|Rechercher une action ou une commande|Scripts|Aucun script correspondant.|Réduire|Réinitialiser|Agrandir|Plein écran|Quitter le plein écran|Molette pour zoomer · Glisser pour déplacer · 0 pour réinitialiser|Source|Dessin en cours…|Graphique indisponible. Consultez le code Mermaid.|Réessayer|Oui|Non',
    es:'Flujos de scripts|Instalación|Navegación|Todos los grupos|Buscar función, script o comando|Scripts|No se encontraron scripts.|Alejar|Restablecer|Acercar|Pantalla completa|Salir de pantalla completa|Rueda para ampliar · Arrastrar para mover · 0 para restablecer|Fuente|Dibujando…|Diagrama no disponible. Consulte el código Mermaid.|Reintentar|Sí|No',
    de:'Skriptabläufe|Installation|Navigation|Alle Gruppen|Funktion, Skript oder Befehl suchen|Skripte|Keine passenden Skripte.|Verkleinern|Zurücksetzen|Vergrößern|Vollbild|Vollbild verlassen|Scrollen zum Zoomen · Ziehen zum Verschieben · 0 zum Zurücksetzen|Quelldatei|Diagramm wird erstellt…|Diagramm nicht verfügbar. Siehe Mermaid-Code.|Erneut versuchen|Ja|Nein',
    ru:'Схемы скриптов|Установка|Навигация|Все группы|Поиск действия, скрипта или команды|Скрипты|Подходящих скриптов нет.|Уменьшить|Сбросить|Увеличить|Во весь экран|Выйти из полноэкранного режима|Колесо — масштаб · Перетаскивание — сдвиг · 0 — сброс|Источник|Подготовка схемы…|Схема недоступна. Откройте код Mermaid.|Повторить|Да|Нет',
    ko:'스크립트 흐름|설치 안내|탐색|모든 그룹|기능, 스크립트 또는 명령 검색|스크립트|일치하는 스크립트가 없습니다.|축소|초기화|확대|전체 화면|전체 화면 종료|휠로 확대 및 축소 · 드래그로 이동 · 0으로 초기화|소스 파일|구성도 그리는 중…|구성도를 열 수 없습니다. Mermaid 코드를 확인하세요.|다시 시도|예|아니요',
    bo:'ལས་རིམ།|སྒྲིག་འཇུག|དཀར་ཆག|ཚོགས་པ་ཚང་མ།|བྱེད་ནུས་དང་བཀའ་བརྡ་འཚོལ།|འཁྲབ་གཞུང་།|འཚོལ་འབྲས་མེད།|ཆུང་དུ་གཏོང་།|སླར་གསོ།|ཆེ་རུ་གཏོང་།|བརྙན་ཡོལ་གང་།|ཕྱིར་འཐོན།|ཆེ་ཆུང་སྒྱུར། · 0 སླར་གསོ།|ཁུངས་ཡིག|རི་མོ་འབྲི་བཞིན་པ།|Mermaid ཁུངས་ཡིག་ལ་གཟིགས།|ཡང་བསྐྱར།|ཡིན།|མིན།'
  }
  const fields = 'heading install nav all search scripts empty out reset in expand collapse help source loading error retry yes no'.split(' ')
  const find = selector => document.querySelector(selector)
  const library = window.extensionWorkflows
  const platforms = [...document.querySelectorAll('.flow-os button')]
  const group = find('#flow-group'), search = find('#flow-search')
  const list = find('#flow-list'), picker = find('#flow-picker')
  const browser = find('.flow-browser'), panel = find('.flow-detail')
  const graph = find('#flow-graph'), progress = find('#flow-progress')
  const retry = find('#flow-retry'), dialog = find('#flow-dialog')
  const controls = [...document.querySelectorAll('[data-zoom]')]
  const expand = find('[data-zoom=expand]')
  let os = 'MacOS', active, matches, words
  let engine, unmount, ready = false, revision = 0
  let renders = Promise.resolve()
  function describe(element, text) {
    element.setAttribute('aria-label', text)
    element.title = text
  }
  function translate() {
    const lang = document.documentElement.lang
    const code = lang === 'zh-Hant' ? 'tw' : lang.split('-')[0]
    const terms = (labels[code] || labels.en).split('|')
    words = Object.fromEntries(fields.map((key,i) => [key,terms[i]]))
    document.querySelectorAll('[data-flow]').forEach(el => el.textContent = words[el.dataset.flow])
    describe(find('.nav-toggle'), words.nav)
    describe(search, words.search)
    search.placeholder = words.search
    describe(group, words.all)
    describe(find('#show-groups'),words.all)
    describe(picker, words.scripts)
    for (const button of controls) describe(button,words[button.dataset.zoom])
    if (dialog.open) describe(expand,words.collapse)
    if (group.options.length) group.options[0].text = words.all
    render()
  }

  // Keep labels literal even when a command includes quotes, angle brackets or Mermaid operators.
  const literal = value => value.replace(/[\r\n]+/g,' ').replace(/[#"'<>;&%]/g,c => '#'+c.charCodeAt(0)+';')
  // A step points to its successor, a yes/no pair, or a terminal success/stop state.
  function routes(steps, next) {
    const lines = []
    next.forEach((target, i) => {
      const text = '"'+steps[i]+'"'
      const node = '  s'+i
      if (Array.isArray(target)) {
        lines.push(node+'('+text+'):::question',
          node+' -->|'+words.yes+'| s'+target[0],
          node+' -->|'+words.no+'| s'+target[1])
      } else if (typeof target === 'boolean') {
        lines.push(node+'(['+text+']):::'+(target?'done':'stop'))
      } else {
        const label = i===0?'(['+text+']):::start':'['+text+']:::action'
        lines.push(node+label+' --> s'+target)
      }
    })
    return lines
  }
  function sequence(steps, entry) {
    const lines = ['  s0(["'+steps[0]+'"]):::start']
    let arrow = '  s0 --> '
    if (entry.decision && entry.failure) {
      lines.push('  s0 --> test{"'+literal(entry.decision)+'"}:::question',
        '  test -->|'+words.no+'| stop(["'+literal(entry.failure)+'"]):::stop')
      arrow = '  test -->|'+words.yes+'| '
    }
    for (let i=1; i<steps.length; i++) {
      const last = i === steps.length-1
      lines.push(arrow+'s'+i+(last?'(["':'["')+steps[i]+(last?'"]):::done':'"]:::action'))
      arrow = '  s'+i+' --> '
    }
    return lines
  }
  function diagram(entry) {
    const steps = entry.steps.map(literal)
    const dark = document.documentElement.hasAttribute('data-dark')
    const nodes = entry.next ? routes(steps,entry.next) : sequence(steps,entry)
    const lines = ['flowchart TB', ...nodes]
    const colors = dark
      ? ['#193c60,#83bbff,#daedff','#242f40,#8d9daf,#eff5ff','#493317,#ffbd66,#ffecd2','#492934,#fd97a7,#ffdfdf','#103e35,#56cdab,#c5ffeb']
      : ['#e3efff,#4879c9,#173f80','#ffffff,#8498af,#1d314c','#fff1d8,#d58a2a,#733e0c','#ffebed,#ce6371,#8c2833','#d9f6ea,#28a281,#075844']
    for (const [i,name] of ['start','action','question','stop','done'].entries()) {
      const [fill,stroke,color] = colors[i].split(',')
      lines.push('  classDef '+name+' fill:'+fill+',stroke:'+stroke+',color:'+color+',stroke-width:1.6px')
    }
    return lines.join('\n')
  }
  function loadMermaid() {
    if (window.mermaid) return Promise.resolve(window.mermaid)
    engine ??= new Promise((resolve,reject) => {
      const script = document.createElement('script')
      script.src = './Vendor/mermaid.min.js'
      script.onload = () => window.mermaid ? resolve(window.mermaid) : reject(new Error('Mermaid unavailable'))
      script.onerror = reject
      document.head.append(script)
    }).catch(error => { engine = null; throw error })
    return engine
  }
  function render() {
    const version = ++revision
    if (!active || !ready) return
    const code = diagram(active)
    find('#flow-code').textContent = code
    graph.setAttribute('aria-busy','true')
    progress.textContent = words.loading
    progress.hidden = false
    retry.hidden = true
    unmount?.()
    unmount = null
    graph.replaceChildren()
    // Mermaid keeps global theme settings. Skip superseded selections before entering its render queue.
    renders = renders.then(async () => {
      if (version !== revision) return
      const mermaid = await loadMermaid()
      if (version !== revision) return
      mermaid.initialize({
        startOnLoad:false, securityLevel:'strict', suppressErrorRendering:true,
        theme:document.documentElement.hasAttribute('data-dark')?'dark':'neutral',
        fontFamily:'system-ui, sans-serif', fontSize:16, htmlLabels:false,
        flowchart:{useMaxWidth:false,htmlLabels:false,wrappingWidth:325,
          rankSpacing:active.next?16:28,nodeSpacing:active.next?14:25,
          padding:active.next?8:12,diagramPadding:active.next?10:18}
      })
      const {svg} = await mermaid.render('workflow-'+version,code)
      if (version !== revision) return
      graph.innerHTML = svg
      graph.firstElementChild.setAttribute('aria-label',active.name)
      // Keep multi-step branches readable, allowing vertical panning on short screens.
      const {width,height} = graph.firstElementChild.viewBox.baseVal
      const fit = Math.min(graph.clientWidth/width,graph.clientHeight/height,1)
      const initialZoom = active.next && fit>0 ? Math.min(graph.clientWidth/width,1)/fit : 1
      unmount = window.JobsDiagramViewport.mount(graph, {initialZoom,onZoom: value => {
        controls[0].disabled = value <= .5
        controls[1].textContent = Math.round(value*100)+'%'
        controls[2].disabled = value >= 5
      }})
      graph.scrollTo(0,0)
      progress.hidden = true
    }).catch(error => {
      if (version !== revision) return
      console.error(error)
      progress.textContent = words.error
      retry.hidden = false
    }).finally(() => {
      if (version === revision) graph.removeAttribute('aria-busy')
    })
  }
  function select(entry) {
    active = entry
    browser.hidden = !entry
    find('#flow-empty').hidden = !!entry
    if (!entry) {
      unmount?.()
      unmount = null
    }
    if (entry) {
      picker.value = entry.id
      for (const option of list.querySelectorAll('button')) {
        if (option.value === entry.id) option.setAttribute('aria-current','true')
        else option.removeAttribute('aria-current')
      }
      find('#flow-name').textContent = entry.name
      find('#flow-category').textContent = os+' / '+entry.group
      const source = find('.flow-source code')
      source.textContent = entry.source
      if (localCheckout) {
        const a = document.createElement('a')
        a.href = '../'+os+'@Extension/'+entry.source.split('/').map(encodeURIComponent).join('/')
        a.textContent = entry.source
        a.target = '_blank'
        a.rel = 'noopener'
        source.replaceChildren(a)
      }
    }
    render()
  }
  function filter() {
    const tokens = search.value.toLowerCase().trim().split(/\s+/)
    matches = library[os].filter(entry => {
      if (group.value && entry.group !== group.value) return false
      const index = [entry.id,entry.name,entry.group,entry.source,...entry.steps].join(' ').toLowerCase()
      return tokens.every(word => index.includes(word))
    })
    find('#flow-count').textContent = matches.length+' / '+library[os].length
    list.replaceChildren()
    picker.replaceChildren()
    let currentGroup, options, block
    for (const entry of matches) {
      if (currentGroup !== entry.group) {
        currentGroup = entry.group
        options = document.createElement('optgroup')
        options.label = currentGroup
        picker.append(options)
        const title = document.createElement('h4')
        title.textContent = currentGroup
        block = document.createElement('div')
        block.append(title)
        list.append(block)
      }
      const button = document.createElement('button')
      button.textContent = entry.name
      button.value = entry.id
      button.onclick = () => select(entry)
      block.append(button)
      options.append(new Option(entry.name,entry.id))
    }
    list.scrollTop = 0
    select(matches[0])
  }
  function switchPlatform(platform, category = "") {
    os = platform
    for (const btn of platforms) btn.setAttribute('aria-pressed',String(os === btn.dataset.os))
    const groups = new Map()
    for (const entry of library[os]) groups.set(entry.group,(groups.get(entry.group)||0)+1)
    group.replaceChildren(new Option(words.all,''))
    for (const [name,count] of groups) group.add(new Option(name+' · '+count,name))
    group.value = category
    filter()
  }
  for (const btn of platforms) {
    btn.querySelector('span').textContent = library[btn.dataset.os].length
    btn.onclick = () => switchPlatform(btn.dataset.os)
    const platform = btn.dataset.os
    const column = document.createElement('div')
    const heading = document.createElement('strong')
    heading.textContent = platform
    column.append(heading)
    for (const category of new Set(library[platform].map(row=>row.group))) {
      const button = document.createElement('button')
      button.textContent = category
      button.onclick = () => {
        search.value = ''
        switchPlatform(platform,category)
        location.hash = 'workflows'
        find('#workflows').scrollIntoView()
        group.focus({preventScroll:true})
      }
      column.append(button)
    }
    find('#flow-groups').append(column)
  }
  group.onchange = search.oninput = filter
  picker.onchange = () => select(matches[picker.selectedIndex])
  retry.onclick = render
  controls.forEach(btn => {
    btn.onclick = () => graph.dispatchEvent(new CustomEvent('diagram-zoom',{detail:btn.dataset.zoom}))
  })
  expand.onclick = () => {
    if (dialog.open) return dialog.close()
    // Preserve the document height while the same live diagram moves to the dialog.
    browser.style.height = browser.offsetHeight+'px'
    dialog.append(panel)
    dialog.showModal()
    expand.setAttribute('aria-pressed','true')
    describe(expand,words.collapse)
    expand.focus({preventScroll:true})
  }
  dialog.onclose = () => {
    browser.append(panel)
    browser.style.removeProperty('height')
    expand.setAttribute('aria-pressed','false')
    describe(expand,words.expand)
    expand.focus({preventScroll:true})
  }
  translate()
  switchPlatform(os)
  document.addEventListener('directory-localized',translate)
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['data-dark']})
  const lazy = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    lazy.disconnect()
    ready = true
    render()
  },{rootMargin:'600px 0px'})
  lazy.observe(find('#workflows'))
})()
