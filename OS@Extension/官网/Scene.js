import * as T from 'three'
import { RoundedBoxGeometry } from './Vendor/RoundedBoxGeometry.js'

const canvas = document.querySelector('.viewer canvas')
const holder = canvas.parentElement
// Keep the transparent product render in place until WebGL has drawn a frame.
const context = canvas.getContext('webgl2', { alpha:true, antialias:true, preserveDrawingBuffer:true })
if (context) mountScene()

function mountScene() {
  const renderer = new T.WebGLRenderer({ canvas, context })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-4, 4, 3, -3, .1, 60)
  camera.position.set(0, 0, 15)
  const model = new T.Group()
  scene.add(model, new T.HemisphereLight(0xfffaff, 0x96a0be, 1.74))
  const studio = (x, y, z, color, strength) => {
    const light = new T.DirectionalLight(color, strength)
    light.position.set(x, y, z)
    scene.add(light)
    return light
  }
  const key = studio(-4, 7, 6, 0xfff2df, 2.1)
  key.castShadow = true
  Object.assign(key.shadow.camera, { left:-5, right:5, top:5, bottom:-5, near:.5, far:23 })
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.normalBias = .017
  key.shadow.bias = -.00018
  studio(4, 2, 4, 0xc6eaff, .84)
  studio(2, 3, -5, 0xc9dfff, 3.5)

  const pi = Math.PI
  const ink = 0x152338, pearl = 0xfffdf2, metal = 0xaabbcd
  const paint = new Map()
  function mesh(parent, geometry, color, x, y, z) {
    if (!paint.has(color)) {
      const chrome = color === metal
      paint.set(color, new T.MeshStandardMaterial({
        color, metalness:chrome ? .54 : .08, roughness:chrome ? .27 : .39
      }))
    }
    const part = new T.Mesh(geometry, paint.get(color))
    part.position.set(x, y, z)
    part.castShadow = part.receiveShadow = true
    parent.add(part)
    return part
  }
  function group(parent, x, y, z) {
    const part = new T.Group()
    parent.add(part)
    part.position.set(x, y, z)
    return part
  }
  function box(parent, c, x, y, z, w, h, d, r = .055) {
    return mesh(parent, new RoundedBoxGeometry(w, h, d, 3, r), c, x, y, z)
  }
  function disk(parent, c, x, y, z, radius, depth) {
    const part = mesh(parent, new T.CylinderGeometry(radius, radius, depth, 56), c, x, y, z)
    part.rotation.x = pi / 2
    return part
  }
  function cable(parent, c, radius, points) {
    const path = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)))
    return mesh(parent, new T.TubeGeometry(path, 56, radius, 12), c, 0, 0, 0)
  }
  function plate(parent, color, x, y, z, points, depth, bevel = .04) {
    const outline = new T.Shape(points.map(v => new T.Vector2(...v)))
    const geometry = new T.ExtrudeGeometry(outline, {
      depth, bevelThickness:bevel, bevelSize:bevel, bevelSegments:4
    })
    return mesh(parent, geometry, color, x, y, z)
  }

  const pitch = .16, yaw = -.26, roll = -.09, view = 3.75
  const pumpkin = 0xff8a28, orange = 0xffae4b, brown = 0xa34217
  // Each cross-section wraps from the base to the crown. The palm curves away
  // at the heel, while both keys share the flatter nose and a common hinge.
  const mouse = group(model,-1.74,-.5,.21)
  mouse.rotation.set(.05,.025,.29)
  const graphite = 0x273344
  const ivory = 0xeee8d9
  function molded(parent,color,begin,end,section) {
    const verts=[], faces=[], rings=64, steps=96
    const rounded = n => Math.sign(n)*Math.abs(n)**.58
    for(let i=0;i<=rings;i++){
      const y=T.MathUtils.lerp(begin,end,(1-Math.cos(pi*i/rings))/2)
      for(let j=0;j<steps;j++){
        const a=2*pi*j/steps
        const [x,z]=section(y,rounded(Math.cos(a)),rounded(Math.sin(a)))
        verts.push(x,y,z)
        if(i<rings){
          const at=i*steps+j, next=i*steps+(j+1)%steps
          faces.push(at,at+steps,next,next,at+steps,next+steps)
        }
      }
    }
    for(let i=1;i<steps-1;i++){
      const last=steps*rings
      faces.push(0,i,i+1,last,last+i+1,last+i)
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
    g.setIndex(faces)
    g.computeVertexNormals()
    return mesh(parent,g,color,0,0,0)
  }
  const fillet = t => Math.sqrt(Math.max(0,1-Math.min(1,Math.max(0,t))**2))
  const width = y => (1.23-.075*Math.sin(2*y)) *
    (.32+.68*fillet((-y-1.02)/1.11))*(.58+.42*fillet((y-1.39)/.65))
  const profile = y => .88-.115*(y+.2)**2
  molded(mouse,graphite,-2.13,2.04,(y,u,v)=>{
    // Keep the chassis below the travel of both key caps and the curved heel.
    const crown = y < .28 ? .32 * fillet((-y-1.55)/.58) : profile(y)-.24
    return [width(y)*u,-.5+(crown+.5)*(v+1)/2]
  })
  molded(mouse,0xb6b5b0,-2.108,2.022,(y,u,v)=>
    [width(y)*1.002*u,-.136+.163*v])
  molded(mouse,ivory,-2.13,.222,(y,u,v)=>{
    const heel=fillet((-y-1.55)/.58)
    const top = profile(y)-.13*u*u
    return [width(y)*1.022*u,.05+(top-.05)*((v+1)/2)*heel]
  })
  cable(mouse,graphite,.031,Array.from({length:25},(_,i)=>{
    const x=(i-12)/12
    return [1.16*x,.263,.795-.123*x*x]
  }))
  const left = group(mouse,0,.3,.826)
  const right = group(mouse,0,.3,.826)
  for (const key of [left,right]) {
    const side=key===left?-1:1
    const cap = molded(key,key===left?pearl:pumpkin,0,1.71,(v,u,t)=>{
      const y=v+.3
      const span = width(y)
      const gap=.024+.195*fillet((Math.abs(y-1.16)-.27)/.211)
      const edge=(1-fillet((v-1.54)/.17))*.09
      const x=gap+edge+(span-gap-edge)*(u+1)/2
      const top=profile(y)-.125*(x/span)**2
      return [side*x,.06+(top-.06)*(t+1)/2-.826]
    })
    if(side===-1){
      const index=cap.geometry.index.array
      for(let i=0;i<index.length;i+=3) [index[i],index[i+1]]=[index[i+1],index[i]]
      cap.geometry.computeVertexNormals()
    }else{
      cap.material=cap.material.clone()
      cap.material.emissive.setHex(0xff8020)
      cap.material.emissiveIntensity=0
      right.userData.cap=cap
    }
  }
  // The slot follows the slope of the shell. Its axle stays across the seam.
  const wheel = group(mouse,0,1.16,.614)
  wheel.rotation.x = Math.atan(-.23*(1.16+.2))
  box(wheel,graphite,0,0,-.023,.415,.964,.225,.11)
  const tire = new T.CylinderGeometry(.356,.356,.254,64)
  tire.rotateZ(pi/2)
  const roller = mesh(wheel,tire,ink,0,0,-.094)
  for (let i=0;i<28;i++) {
    const angle = i*2*pi/28
    const ridge = box(roller,0x57677c,0,.356*Math.sin(angle),.356*Math.cos(angle),.24,.038,.022,.01)
    ridge.rotation.x = -angle
  }
  // Flexible cord, ridged strain relief, and a dark foot on the underside.
  cable(mouse,graphite,.067,[[0,1.92,.03],[0,2.48,.03],[.32,2.97,.03],[1.11,2.98,0],[1.94,2.67,.04],[2.5,2.42,.06],[2.97,2.29,.1]])
  const plug=group(mouse,2.97,2.29,.1)
  plug.rotation.z=-.19
  box(plug,graphite,.28,0,0,.66,.43,.29,.087)
  box(plug,metal,.788,0,0,.39,.35,.188,.022)
  for(const y of [-.087,.087]) box(plug,ink,.82,y,.094,.083,.064,.012,.003)
  for(let i=0;i<5;i++) {
    mesh(mouse,new T.CylinderGeometry(.121-.008*i,.128-.008*i,.089,24),graphite,0,2.055+i*.095,.06)
  }
  for (const y of [-1.57,1.57]) box(mouse,ink,0,y,-.49,1.45,.31,.047,.023)
  box(mouse,ink,0,0,-.547,.4,.56,.055,.025)
  disk(mouse,0xd94622,0,0,-.588,.107,.033)
  const menu = group(model, 1.66, -.08, -.32)
  menu.rotation.set(.04,.34,-.015)
  box(menu, brown,0,0,-.08,3.49,4.16,.46,.21)
  box(menu, 0xffebcc,0,.02,.075,3.51,4.16,.39,.19)
  const lines = []
  const positions = [1.41,.47,-.47,-1.41]
  positions.forEach((y, i) => {
    const row = group(menu,0,y,.28)
    const tile = box(row, pearl,0,0,.03,3.17,.845,.15,.074)
    const fg = [0xea6e14, 0x3472c8, 0x0e957e, 0x8d54da][i]
    if (i === 0) {
      box(row, fg,-1.035,-.028,.153,.61,.38,.12)
      box(row, fg,-1.17,.136,.15,.34,.17,.103)
      box(row,orange,-1.02,-.094,.22,.6,.276,.08)
    } else if (i === 1) {
      box(row, fg,-1.21,0,.17,.073,.49,.085)
      cable(row,fg,.038,[[-1.21,-.106,.17],[-.898,.013,.17],[-.88,.166,.17]])
      for (const [x,y] of [[-1.21,-.23],[-1.21,.23],[-.881,.18]]) disk(row,fg,x,y,.175,.097,.106)
    } else if (i === 2) {
      box(row,fg,-1.044,0,.163,.41,.62,.112)
      box(row,pearl,-1.044,.03,.221,.295,.413,.048)
      disk(row,pearl,-1.04,-.232,.219,.035,.034)
    } else {
      for(const s of [-1,1]) {
        for(const t of [-1,1]) box(row,fg,-1.04+.24*s,.09*t,.148,.266,.088,.115).rotation.z=-s*t*.82
      }
      box(row,fg,-1.04,0,.14,.065,.43,.08).rotation.z=-.29
    }
    const w=[1.1,.83,1.22,.95][i]
    box(row,ink,-.44+w/2,0,.136,w,.106,.061)
    for(const s of [-1,1]) box(row,ink,1.216,.071*s,.137,.211,.067,.064).rotation.z=-s*.724
    lines.push({row,tile})
  })
  // The cursor follows the actual pressed chip, including the fourth command family.
  const pointer = group(menu,.79,0,.72)
  pointer.scale.setScalar(.81)
  const arrow = [[0,0],[.21,-1.42],[.57,-1.06],[.9,-1.69],[1.23,-1.51],[.87,-.89],[1.41,-.81]]
  plate(pointer,ink,0,0,0,arrow,.17,.054)
  plate(pointer,pearl,0,0,.176,arrow,.12,.008)
  const selectedGroup = () => Array.from(document.querySelectorAll('.chip'))
    .findIndex(button => button.getAttribute('aria-pressed')==='true')-1
  function select(index) {
    const target = index < 0 ? 1 : index
    const from = pointer.position.y, fromX = pointer.position.x
    const rest = lines.map(({row})=>row.position.z)
    return progress => {
      const pulse = Math.sin(pi*progress)
      menu.position.z = -.32 + .06 * pulse
      pointer.position.x = T.MathUtils.lerp(fromX, index < 0 ? .79 : .518, progress)
      pointer.position.y = T.MathUtils.lerp(from, positions[target]+.16, progress)
      lines.forEach(({row,tile},i) => {
        row.position.z = T.MathUtils.lerp(rest[i], i===target ? .5 : .28, progress) + (i===target ? .08*pulse : 0)
        tile.material = paint.get(i===target ? orange : pearl)
      })
    }
  }
  select(selectedGroup())(1)

  let rx = 0, ry = 0, drag = null, animation = 0, lost = false
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  function draw() {
    if (lost) return
    model.rotation.set(pitch + rx, yaw + ry, roll, 'YXZ')
    renderer.render(scene, camera)
  }
  function layout() {
    const { width, height } = canvas.getBoundingClientRect()
    if (!width || !height) return
    const aspect = width / height
    const radius = Math.max(view, view * 1.2 / aspect)
    Object.assign(camera, { left:-radius*aspect, right:radius*aspect, top:radius-.19, bottom:-radius-.19 })
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    draw()
  }

  // Animate only the transition between two states. No idle render loop.
  let finish
  function settle() {
    cancelAnimationFrame(animation)
    if (finish) finish(1)
    finish = null
    draw()
  }
  function animate(duration, update) {
    settle()
    finish = update
    if (reduced.matches || document.hidden || lost) return settle()
    const start = performance.now()
    const tick = now => {
      const f = Math.max(0, (now-start) / duration)
      if (f >= 1) return settle()
      update(1 - (1-f)**3)
      draw()
      animation = requestAnimationFrame(tick)
    }
    animation = requestAnimationFrame(tick)
  }
  let selected = selectedGroup()
  document.addEventListener('select-group', event => {
    const choice = selectedGroup(event)
    if (choice === selected) return
    selected = choice
    settle()
    animate(420, select(choice))
  })
  // A short hinged stroke belongs to the physical key, independent of menu changes.
  const travel = -.031
  let keyFrame = 0
  function resetKey() {
    cancelAnimationFrame(keyFrame)
    right.rotation.x = 0
  }
  function stroke(hold) {
    cancelAnimationFrame(keyFrame)
    if (reduced.matches || document.hidden || lost) return
    const start = performance.now()
    const from = right.rotation.x
    const down = 62 * (1 - from / travel)
    function tick(now) {
      const ms = Math.max(0, now-start)
      if (ms < down) {
        right.rotation.x = T.MathUtils.lerp(from,travel,1-(1-ms/down)**2)
      } else if (hold) {
        right.rotation.x = travel
      } else {
        right.rotation.x = travel * Math.max(0,1-(ms-down)/100)**2
      }
      draw()
      if (ms < down || (!hold && ms < down+100)) keyFrame = requestAnimationFrame(tick)
    }
    keyFrame = requestAnimationFrame(tick)
  }
  const ray = new T.Raycaster()
  const coord = new T.Vector2()
  const rightKey = right.userData.cap
  rightKey.userData.action = 'next'
  lines.forEach(({row},index)=>{row.userData.action=index})
  function hit(event) {
    const rect=canvas.getBoundingClientRect()
    coord.set((event.clientX-rect.left)/rect.width*2-1,1-(event.clientY-rect.top)/rect.height*2)
    ray.setFromCamera(coord,camera)
    let part = ray.intersectObject(model,true)[0]?.object
    while (part) {
      if (part.userData.action !== undefined) return part.userData.action
      part=part.parent
    }
    return null
  }
  const chips = [...document.querySelectorAll('.chip')]
  function press(action) {
    const choice = action==='next' ? (selectedGroup()+2)%chips.length : action+1
    if (chips[choice].getAttribute('aria-pressed')==='true') {
      settle()
      animate(460,select(choice-1))
    } else chips[choice].click()
  }
  function hover(action) {
    const intensity = action==='next' ? .16 : 0
    canvas.style.cursor = action===null?'grab':'pointer'
    if (rightKey.material.emissiveIntensity !== intensity) {
      rightKey.material.emissiveIntensity=intensity
      draw()
    }
  }
  canvas.onpointerdown = event => {
    if (!event.isPrimary || drag || ![0,2].includes(event.button)) return
    settle()
    const action=hit(event)
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,rx,ry,action,moved:false}
    canvas.setPointerCapture(event.pointerId)
    if (action==='next') stroke(true)
  }
  canvas.onpointermove = event => {
    if (!drag) return hover(hit(event))
    if (drag.id!==event.pointerId) return
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y
    if (!drag.moved && Math.hypot(dx,dy)<6) return
    if (!drag.moved) resetKey()
    drag.moved=true
    canvas.style.cursor='grabbing'
    rightKey.material.emissiveIntensity=0
    ry=drag.ry+dx*.012
    rx=T.MathUtils.clamp(drag.rx+dy*.012,-1,1)
    draw()
  }
  function release(event) {
    if (!drag || drag.id!==event.pointerId) return
    const {action,moved,x,y}=drag
    drag=null
    const target=event.type==='pointerup'?hit(event):null
    if (!moved && action==='next') {
      if (event.type==='pointerup') stroke(false)
      else { resetKey(); draw() }
    }
    // At the lip of the wheel a depressed key can disappear behind the bezel.
    const tap = event.type==='pointerup' && !moved && Math.hypot(event.clientX-x,event.clientY-y)<6
    if (tap && action!==null && (action==='next' || action===target)) press(action)
    hover(event.pointerType==='touch'?null:target)
  }
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=release
  canvas.onpointerleave=()=>{ if(!drag) hover(null) }
  canvas.oncontextmenu=event=>{ if(hit(event)!==null) event.preventDefault() }
  const reset = () => { resetKey(); settle(); rx = ry = 0; draw() }
  holder.querySelector('.restore').onclick = reset
  canvas.onkeydown = event => {
    if (event.key==='Enter' || event.key===' ') {
      event.preventDefault()
      if (!event.repeat) {
        stroke(false)
        press('next')
      }
    } else if (event.key === 'Home') {
      event.preventDefault()
      reset()
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      settle()
      ry += event.key === 'ArrowLeft' ? -.3 : .3
      draw()
    }
  }
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault()
    lost = true
    cancelInteraction()
    holder.classList.remove('live')
  })
  canvas.addEventListener('webglcontextrestored', () => {
    lost = false
    layout()
    holder.classList.add('live')
  })
  function cancelInteraction() {
    drag = null
    resetKey()
    hover(null)
    settle()
  }
  reduced.addEventListener('change', cancelInteraction)
  window.addEventListener('blur', cancelInteraction)
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelInteraction() })
  new ResizeObserver(layout).observe(canvas)
  if (!reduced.matches) ry = -.48
  layout()
  holder.classList.add('live')
  animate(780, progress => { ry = -.48 * (1-progress) })
}
