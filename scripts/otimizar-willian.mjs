// Gera public/media/willian-hero-*.webp a partir de ref/willian-iluminaçao-sem-fundo.png (recorte com
// luz ciano na borda). Corta a parte de baixo da foto, na altura dos bolsos, para o rosto ganhar espaço.
// A versão anterior (ref/Willian-sem-fundo.png → willian-recorte-*.webp) continua em public/media.
import sharp from 'sharp'

const src = 'ref/willian-iluminaçao-sem-fundo.png'
const { width, height } = await sharp(src).metadata()
const keep = Math.round(height * 0.82) // corta ~18% de baixo
const cropped = await sharp(src).extract({ left: 0, top: 0, width, height: keep }).png().toBuffer()
for (const size of [1086, 840, 600]) {
  const out = `public/media/willian-hero-${size}.webp`
  const meta = await sharp(cropped).resize({ width: size }).webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(out)
  console.log(out, meta.width + 'x' + meta.height, Math.round(meta.size / 1024) + ' KB')
}
