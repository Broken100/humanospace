// Submarca QR.humanospace: acceso al panel de placas QR/NFC desde la cabecera, el menú y el pie.
// Se usa en build.cjs (cheerio) y, para los HTML ya generados, desde aplicar() con inserciones de texto.
const fs = require('fs')
const PANEL = 'https://qr.humanospace.com/panel'
const ICON = '<svg viewBox="0 0 52 48" aria-hidden="true"><use href="/humanospace/marcas.svg#humano"></use></svg>'
const HEADER = `<a class="hs-qr" href="${PANEL}" aria-label="QR.humanospace: panel de placas QR y NFC">${ICON}<span><b>QR</b><span class="hs-qr__dot">.humanospace</span></span></a>`
const MENU = `<a class="button-secondary agency-menu__qr" href="${PANEL}">QR.humanospace · Panel</a>`
const FOOT = `<a class="hs-qr-foot" href="${PANEL}">${ICON}<span><b>QR<span>.humanospace</span></b><small>Placas NFC y QR dinámicos · Entrar al panel</small></span></a>`

function submarca($) {
  if ($('.hs-qr').length) return
  $('header-actions').first().before(HEADER)
  $('.agency-menu__note').first().before(MENU)
  $('.hs-foot').first().closest('.logo-block').after(FOOT)
}

// Inserta la misma marca en un HTML ya generado sin reformatearlo.
function insertar(html) {
  if (html.includes('class="hs-qr"')) return html
  if (!html.includes('<header-actions>')) return html
  html = html.replace('<header-actions>', HEADER + '<header-actions>')
  html = html.replace('<p class="agency-menu__note">', MENU + '<p class="agency-menu__note">')
  html = html.replace(/(class="hs-logo hs-foot"[^>]*>\s*<\/div>\s*<\/div>)/, '$1' + FOOT)
  return html
}

function aplicar(dir = 'site') {
  let n = 0
  for (const f of fs.readdirSync(dir, { recursive: true })) {
    const p = dir + '/' + String(f).replaceAll('\\', '/')
    if (!p.endsWith('.html') || p.includes('/cdn/')) continue
    const before = fs.readFileSync(p, 'utf8'), after = insertar(before)
    if (after !== before) { fs.writeFileSync(p, after); n++ }
  }
  return n
}

module.exports = submarca
module.exports.insertar = insertar
module.exports.aplicar = aplicar
module.exports.PANEL = PANEL
if (require.main === module) console.log('Páginas actualizadas:', aplicar())
