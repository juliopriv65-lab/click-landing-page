// Gera as duas camadas da foto do Sobre (efeito 3D com o mouse):
//   public/media/sobre-cenario-*.webp  ← ref/Vale montanhoso verde com corrimão de madeira-2.png (fundo)
//   public/media/sobre-willian-*.webp  ← ref/Recorte transparente do retrato de Willian-1.png (frente, com transparência)
// As duas fotos têm o mesmo tamanho (1086x1448); o mesmo recorte 4:5, mais fechado, vale para ambas.
import sharp from 'sharp'

const crop = { left: 109, top: 282, width: 934, height: 1166 }
const layers = [
  ['ref/Vale montanhoso verde com corrimão de madeira-2.png', 'sobre-cenario', { quality: 72 }],
  ['ref/Recorte transparente do retrato de Willian-1.png', 'sobre-willian', { quality: 80, alphaQuality: 90 }],
]
for (const [src, name, opts] of layers) {
  const base = await sharp(src).extract(crop).toBuffer()
  for (const size of [934, 640]) {
    const out = `public/media/${name}-${size}.webp`
    const meta = await sharp(base).resize({ width: size }).webp({ ...opts, effort: 6 }).toFile(out)
    console.log(out, meta.width + 'x' + meta.height, Math.round(meta.size / 1024) + ' KB')
  }
}
