// Lupa que sigue al cursor en toda la portada, con la misma distorsión del título
// «Tu sitio web a medida» (liquid-lens): aumento suave con la curva (1 - r²)².
// Se oculta sobre botones, enlaces y campos, y donde ya actúa la lente del título.
(() => {
  const fine = matchMedia('(hover: hover) and (pointer: fine)')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const chromium = navigator.userAgentData?.brands?.some((b) => /Chromium/.test(b.brand))
  if (!fine.matches || reduced.matches || !chromium || !CSS.supports('backdrop-filter', 'url(#x)')) return

  const R = 140, D = R * 2, PULL = 0.256, S = Math.round(R * 0.2)
  const SKIP = 'a,button,input,select,textarea,label,summary,[role=button],[role=link],[contenteditable],liquid-lens[data-active]'

  // Mapa de desplazamiento: misma curva que el shader original, (1 - r²)².
  const map = document.createElement('canvas')
  map.width = map.height = D
  const ctx = map.getContext('2d'), img = ctx.createImageData(D, D)
  for (let y = 0; y < D; y++)
    for (let x = 0; x < D; x++) {
      const dx = x + 0.5 - R, dy = y + 0.5 - R
      const reach = Math.min(1, Math.hypot(dx, dy) / R), lens = (1 - reach * reach) ** 2
      const i = (y * D + x) * 4
      img.data[i] = Math.round((0.5 - (dx * PULL * lens) / S) * 255)
      img.data[i + 1] = Math.round((0.5 - (dy * PULL * lens) / S) * 255)
      img.data[i + 2] = 128
      img.data[i + 3] = 255
    }
  ctx.putImageData(img, 0, 0)
  const mapUrl = map.toDataURL()

  const NS = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('width', '0')
  svg.setAttribute('height', '0')
  svg.style.position = 'absolute'
  svg.innerHTML = `<filter id="hs-lupa" x="0" y="0" width="${D}" height="${D}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    <feImage href="${mapUrl}" x="0" y="0" width="${D}" height="${D}" preserveAspectRatio="none" result="map"/>
    <feDisplacementMap in="SourceGraphic" in2="map" scale="0" xChannelSelector="R" yChannelSelector="G"/>
  </filter>`
  const disp = [...svg.querySelectorAll('feDisplacementMap')], ratio = [0.24 / PULL]

  const lens = document.createElement('div')
  lens.className = 'hs-lupa'
  lens.setAttribute('aria-hidden', 'true')
  lens.style.cssText = `position:fixed;left:0;top:0;width:${D}px;height:${D}px;border-radius:50%;pointer-events:none;z-index:2147483000;backdrop-filter:url(#hs-lupa);-webkit-backdrop-filter:url(#hs-lupa);will-change:transform;opacity:0`
  document.body.append(svg, lens)

  let lastScale = '', x = -999, y = -999, tx = x, ty = y, s = 0, ts = 0, frame = 0, shown = -1
  const paused = () => document.documentElement.dataset.motion === 'paused'
  function draw() {
    frame = 0
    x += (tx - x) * 0.2
    y += (ty - y) * 0.2
    s += (ts - s) * (ts ? 0.14 : 0.25)
    if (Math.abs(ts - s) < 0.02) s = ts
    lens.style.transform = `translate3d(${(x - R).toFixed(1)}px,${(y - R).toFixed(1)}px,0)`
    const on = s > 0.01 ? 1 : 0
    if (on !== shown) lens.style.opacity = shown = on
    const sc = (S * s).toFixed(1)
    if (sc !== lastScale) { lastScale = sc; disp.forEach((d, k) => d.setAttribute('scale', (S * ratio[k] * s).toFixed(1))) }
    if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 || s !== ts) frame = requestAnimationFrame(draw)
  }
  const go = () => frame || (frame = requestAnimationFrame(draw))
  const aim = (el) => { ts = paused() || el?.closest?.(SKIP) ? 0 : 1; go() }
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    if (x < -900) { x = e.clientX; y = e.clientY }
    tx = e.clientX
    ty = e.clientY
    aim(e.target)
  }, { passive: true })
  // Al desplazar, el elemento bajo el cursor cambia sin mover el ratón.
  addEventListener('scroll', () => { if (x > -900) aim(document.elementFromPoint(tx, ty)) }, { passive: true })
  document.documentElement.addEventListener('pointerleave', () => { ts = 0; go() })
  addEventListener('blur', () => { ts = 0; go() })
})()
