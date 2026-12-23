// @ts-nocheck
// Lio: o mesmo desenho usado no painel (mercadopro_newft/src/components/LioActor.jsx).
const { sin, cos, PI, min, max } = Math
const ink = '#051439',
  sun = '#ffd462',
  mint = '#71ffbc'
const pulse = (phase, center, width) => Math.exp(-(((phase - center) / width) ** 2))

// The fur and handle are baked once. Arms, hands, face, legs and props
// share a 320-unit stage and are articulated independently at runtime.
export function lioDraw(c, image, scene, t, look, still) {
  const wave = sin(t * 3.25),
    phase = t % 4.6
  const empty = scene === 'empty',
    low = scene === 'low',
    worry = empty || low || scene === 'error'
  const win = ['win', 'star', 'paid', 'trophy'].includes(scene)
  // A short pickup, then inspect the box, lift it and tip it to either side.
  const carrying = empty || low || scene === 'box'
  const enter = still ? 0 : 1 - min(1, t / 0.56)
  const peek = empty ? pulse(t % 4, 1.35, 0.56) : low ? pulse(t % 4, 1.35, 0.28) : 0
  const turn = empty ? 0.21 * sin(5 * t) * peek : low ? 0.08 * sin(3 * t) : 0
  const lift =
    scene === 'trophy' ? 22 * pulse(t % 3.1, 0.62, 0.37) : carrying ? 15 * peek - 60 * enter ** 2 : 0
  const up = win ? pulse(t % 3.1, 0.61, 0.215) : 0
  const study = ['empty', 'low', 'book', 'search', 'money', 'write', 'receipt'].includes(scene)
  const nod = study ? (1 + sin(2 * t)) / 2 : pulse(phase, 1.9, 0.21)
  const draw = (fill, stroke, width = 1) => {
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = width
      c.stroke()
    }
  }
  function oval(x, y, w, h, fill) {
    c.beginPath()
    c.ellipse(x, y, w, h, 0, 0, 2 * PI)
    draw(fill)
  }
  function rect(x, y, w, h, r, fill) {
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    draw(fill)
  }
  function path(points, fill, stroke, width) {
    c.beginPath()
    c.moveTo(...points[0])
    points.slice(1).forEach((v) => (v.length === 2 ? c.lineTo(...v) : c.quadraticCurveTo(...v)))
    draw(fill, stroke, width)
  }
  function shade(x, y, r, base = '#1165d9', dark = '#032979') {
    const g = c.createRadialGradient(x - r * 0.25, y - r * 0.53, 0, x, y, r)
    g.addColorStop(0, '#439fff')
    g.addColorStop(0.45, base)
    g.addColorStop(1, dark)
    return g
  }
  const shift = (x, y, ang = 0) => {
    c.save()
    c.translate(x, y)
    c.rotate(ang)
  }
  const end = () => c.restore()
  const blue = '#1469ec'
  c.clearRect(0, 0, 320, 320)
  c.lineCap = 'round'
  c.lineJoin = 'round'
  oval(160, 299, 96 - 18 * up, 9, '#00194538')
  shift(160, 149 + wave * 2 - 29 * up)
  for (const s of [-1, 1]) {
    shift(44 * s, 113 - 6 * up, s * (0.11 + 0.37 * up))
    rect(-17, -27, 34, 54, 14, shade(0, 0, 32))
    oval(2 * s, 19, 28, 16, shade(0, 18, 27, '#0b3887', '#021749'))
    rect(-26, 24, 57, 8, 4, '#051c54')
    end()
  }
  const tilt = look.x * 0.062 + 0.039 * sin(t * 1.7) - turn * 0.54
  c.rotate(tilt)
  const holding = [
    'empty',
    'low',
    'box',
    'book',
    'people',
    'money',
    'chart',
    'write',
    'receipt',
    'clock',
    'shield',
    'trophy',
    'paid',
    'error',
  ].includes(scene)
  const y = holding ? 83 + wave * 4 - lift : 53
  function arm(s, x, yy) {
    const nodes = [
      [s * 79, 10],
      [s * 139, 40 + (yy - 50) * 0.4, x, yy],
    ]
    path(nodes, null, '#02277f', 33)
    path(nodes, null, '#0a52bc', 28)
    path(
      [
        [s * 83, 8],
        [s * 137, 36 + (yy - 50) * 0.4, x, yy - 4],
      ],
      null,
      '#2278df',
      13,
    )
  }
  const pointing = scene === 'point',
    scanning = scene === 'search'
  const handX = holding ? 63 : win ? 106 : 123
  const handY = holding ? y : win ? -36 - 21 * up : 58 + wave * 5
  const rx = scanning
    ? 56 + 28 * sin(t * 2.4)
    : pointing
      ? 124 + 7 * wave
      : holding
        ? 65
        : win
          ? 112
          : 121 + 10 * wave
  const ry = scanning
    ? 39 + 9 * wave
    : pointing
      ? 2 + 5 * wave
      : holding
        ? y
        : win
          ? -31 - 23 * up
          : -17 + 18 * sin(t * 6)
  const leftY = handY - 63 * sin(turn),
    rightY = ry + 65 * sin(turn)
  arm(-1, -handX, leftY)
  arm(1, rx, rightY)
  c.drawImage(image, -110, -134 + nod * 6, 220, 222)
  shift(look.x * 10 + peek * 9 * sin(t * 5), look.y * 6 + nod * 9 + peek * 5)
  const blink = still ? 0 : max(pulse(phase, 0.94, 0.067), pulse(phase, 3.66, 0.081))
  for (const s of [-1, 1]) {
    const x = s * 32,
      wink = win && s === 1 ? pulse(t % 3.1, 0.75, 0.18) : 0
    const open = max(0.08, 1 - blink - wink)
    oval(x, -6, 10, 15 * open, ink)
    if (open > 0.45) oval(x - 2 + look.x * 3, -6 - 6 * open, 3, 3 * open, 'white')
    const b = worry ? 7 : -4 + 2 * wave
    path(
      [
        [x - s * 12, -32 - b],
        [x, -41 - b * 1.4, x + s * 14, -34 + b * 0.7],
      ],
      null,
      ink,
      5,
    )
  }
  path(
    [
      [-15, 16],
      [0, worry ? 5 : 28, 16, worry ? 17 : 12 + wave * 2],
    ],
    null,
    ink,
    4.3,
  )
  end()
  shift(0, y - 7, turn)
  if (['empty', 'low', 'box'].includes(scene)) {
    const flap = 8 + 8 * sin(t * 3) + 9 * peek
    path(
      [
        [-67, -25],
        [0, -47],
        [67, -25],
        [0, 0],
        [-67, -25],
      ],
      '#743c18',
      '#ffcf82',
      3,
    )
    if (!empty)
      for (let k = 0; k < (low ? 1 : 3); k++) {
        const fall = still ? 1 : min(1, max(0, (t - 0.23 - 0.115 * k) / 0.34))
        if (!fall) continue
        const line = -53 + 4 * sin(t * 3 + k) - 55 * (1 - fall ** 2)
        shift(low ? 0 : (k - 1) * 23, line, (1 - fall) * 0.48)
        c.globalAlpha = fall
        rect(-20, 0, 41, 45, 8, [mint, '#629eff', '#fafaff'][k])
        rect(-6, 1, 12, 14, 2, '#ffffff88')
        end()
      }
    path(
      [
        [-67, -25],
        [0, -4],
        [0, 64],
        [-67, 40],
      ],
      '#ec9544',
    )
    path(
      [
        [67, -25],
        [0, -4],
        [0, 64],
        [67, 40],
      ],
      '#ba6027',
    )
    path(
      [
        [-67, -25],
        [-89, -6 + flap],
        [-20, 16 + flap],
        [0, -4],
      ],
      '#ffc77c',
    )
    path(
      [
        [67, -25],
        [86, -6 + flap],
        [22, 16 + flap],
        [0, -4],
      ],
      '#f9b458',
    )
    if (worry) {
      oval(58, -58 + wave * 4, 19, 19, empty ? '#ff5157' : '#ffd062')
      rect(55, -69 + wave * 4, 6, 14, 3, ink)
      oval(58, -50 + wave * 4, 3, 3, ink)
    }
  } else if (scene === 'book') {
    for (const s of [-1, 1]) {
      path(
        [
          [0, -21],
          [s * 33, -39, s * 68, -32],
          [s * 68, 39],
          [s * 31, 34, 0, 49],
        ],
        '#f4f7ff',
        '#899cfb',
        5,
      )
      for (let j = 0; j < 3; j++)
        path(
          [
            [13 * s, -8 + j * 13],
            [s * 52, -14 + j * 13],
          ],
          null,
          blue,
          3,
        )
    }
    const page = cos(t * 2)
    path(
      [
        [0, -21],
        [page * 55, -54],
        [page * 58, 19],
        [0, 49],
      ],
      '#bccfff',
    )
  } else if (scene === 'trophy') {
    for (const s of [-1, 1])
      path(
        [
          [s * 30, -34],
          [s * 92, -48, s * 43, 10],
          [0, 12],
        ],
        null,
        sun,
        10,
      )
    rect(-7, -7, 14, 44, 4, sun)
    rect(-34, 30, 68, 14, 6, sun)
    path(
      [
        [-43, -48],
        [-40, 41, 0, 15],
        [40, 41, 43, -48],
      ],
      sun,
    )
    oval(0, -20, 11, 12, '#ed8d22')
  } else if (scene === 'shield') {
    path(
      [
        [-58, -24],
        [0, -45],
        [58, -24],
        [60, 30, 0, 57],
        [-60, 30, -58, -24],
      ],
      mint,
      '#0757aa',
      4,
    )
    path(
      [
        [-21, 3],
        [-5, 17],
        [25, -15],
      ],
      null,
      ink,
      8,
    )
  } else if (scene === 'clock') {
    oval(0, 0, 53, 53, blue)
    oval(0, 0, 46, 46, 'white')
    path(
      [
        [0, -24],
        [0, 0],
        [33 * sin(t * 2), -33 * cos(t * 2)],
      ],
      null,
      ink,
      6,
    )
  } else if (holding) {
    rect(-68, -42, 136, 92, 14, ink)
    if (scene === 'chart') {
      for (let i = 0; i < 5; i++) {
        const v = 15 + i * 10 + 10 * sin(t * 3 - i)
        rect(-49 + 21 * i, 31 - v, 14, v, 4, i === 4 ? mint : '#65afff')
      }
    } else if (scene === 'people') {
      oval(-26, -8, 14, 14, mint)
      rect(-47, 10, 42, 19, 9, mint)
      for (let i = 0; i < 3; i++) rect(6, -12 + i * 14, 42 - i * 6, 5, 2, 'white')
      const sweep = (t % 2.6) / 2.6
      rect(-53, -32 + 66 * sweep, 105, 3, 1, '#71ffbc90')
    } else if (['money', 'paid'].includes(scene)) {
      for (let i = 0; i < 3; i++)
        for (let j = 0; j <= i + 1; j++)
          rect(-53 + i * 36, 19 - j * 12 + wave * 2, 31, 10, 4, j % 2 ? sun : '#ed9823')
      oval(34, -30 - 14 * Math.abs(wave), 16, 16, sun)
    } else if (scene === 'error') {
      path(
        [
          [-19, -15],
          [19, 23],
        ],
        null,
        '#ff7878',
        11,
      )
      path(
        [
          [19, -15],
          [-19, 23],
        ],
        null,
        '#ff7878',
        11,
      )
    } else {
      const feed = scene === 'receipt' ? 12 * (1 + sin(t * 2)) : 0
      rect(-47, -53 - feed, 94, 89 + feed, 5, '#fbfcff')
      for (let i = 0; i < 4; i++)
        rect(-34, -34 + i * 15 - feed, 16 + 47 * min(1, max(0.04, ((t * 0.8) % 1) * 5 - i)), 6, 2, blue)
      if (scene === 'write') {
        const progress = ((t * 0.8) % 1) * 5
        shift(-14 + 43 * (progress % 1), -32 + 15 * min(3, Math.floor(progress)), 0.65)
        rect(-5, -46, 10, 45, 2, sun)
        path(
          [
            [-5, -1],
            [5, -1],
            [0, 8],
          ],
          ink,
        )
        end()
      }
    }
  }
  end()
  if (scanning) {
    path(
      [
        [rx, ry],
        [rx - 18, ry - 29],
      ],
      null,
      '#051a42',
      11,
    )
    oval(rx - 27, ry - 51, 31, 31, '#9ce2ff63')
    c.beginPath()
    c.arc(rx - 27, ry - 51, 31, 0, PI * 2)
    draw(null, '#e9f9ff', 6)
  }
  function hand(x, y, s) {
    shift(x, y, s * wave * 0.19)
    oval(0, 0, 18, 19, shade(0, 0, 21))
    if (pointing && s === 1) rect(-2, -15, 28, 10, 5, '#3689ee')
    else if (!holding && !win && s === 1 && !scanning)
      for (let i = -1; i <= 1; i++) rect(i * 10 - 5, -29 + 3 * Math.abs(i), 10, 23, 5, '#277ff5')
    oval(-s * 11, -10, 9, 12, shade(-s * 11, -10, 15))
    for (let k = 0; k < 3; k++) oval(-s * 8, 1 + 6 * k, 10, 4, '#2073e0')
    end()
  }
  hand(-handX, leftY, -1)
  hand(rx, rightY, 1)
  if (win)
    for (let i = 0; i < 15; i++) {
      const q = (t * 0.72 + i * 0.13) % 1
      shift(135 * cos(i * 2.39), -109 + q * 190, i + 6 * q)
      rect(-3, -7, 6, 14, 1, [sun, mint, '#4ba5ff'][i % 3])
      end()
    }
  end()
}
