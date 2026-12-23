import { useEffect, useRef } from 'react'
import BackdropPattern from './BackdropPattern'

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScroll;
  uniform float uAspect;
  uniform vec2 uMouse;

  vec3 permute(vec3 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
      -0.577350269189626,
      0.024390243902439
    );
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(
      permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0)
    );
    vec3 m = max(
      0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)),
      0.0
    );
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 centered = vec2((vUv.x - 0.5) * uAspect, vUv.y - 0.5);
    vec2 plane = centered * 2.35;

    float n1 = snoise(plane + vec2(0.0, uTime * 0.11));
    float n2 = snoise(plane * 2.15 - vec2(uTime * 0.06, uTime * 0.04)) * 0.35;

    vec2 mouseVec = vec2((vUv.x - uMouse.x) * uAspect, vUv.y - uMouse.y);
    float mouseInfluence = (1.0 - smoothstep(0.0, 0.65, length(mouseVec))) * 0.24;

    float elevation = (n1 + n2) * (0.42 + uScroll * 0.28 + mouseInfluence);

    vec3 cObsidian = vec3(0.035, 0.035, 0.043);
    vec3 cGraphite = vec3(0.068, 0.086, 0.125);
    vec3 cJade = vec3(0.369, 0.918, 0.831);

    float verticalMix = clamp(vUv.y * 0.72 + elevation * 0.45, 0.0, 1.0);
    vec3 color = mix(cObsidian, cGraphite, verticalMix);

    float ridge = smoothstep(0.22, 0.68, elevation);
    color = mix(color, cJade, ridge * 0.11);

    float grain = (hash(vUv * 900.0 + fract(uTime * 0.37)) - 0.5) * 0.022;
    float vignette = 1.0 - smoothstep(0.35, 1.25, length(centered * vec2(0.85, 1.05)));

    gl_FragColor = vec4(max(color * (0.72 + 0.28 * vignette) + grain, 0.0), 1.0);
  }
`

function compileShader(gl, type, source) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function BackgroundCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    })

    if (!gl) return undefined

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (!vs || !fs) return undefined

    const program = gl.createProgram()
    if (!program) return undefined
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      return undefined
    }

    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const posLoc = gl.getAttribLocation(program, 'aPosition')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(program, 'uTime')
    const uScroll = gl.getUniformLocation(program, 'uScroll')
    const uAspect = gl.getUniformLocation(program, 'uAspect')
    const uMouse = gl.getUniformLocation(program, 'uMouse')

    let aspect = 1
    let scrollBoost = 0
    const mouseTarget = { x: 0.5, y: 0.5 }
    const mouseCurrent = { x: 0.5, y: 0.5 }
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let prefersReduced = reducedMotionQuery.matches
    let rafId = 0
    const startTime = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const width = Math.max(1, Math.floor(window.innerWidth * dpr))
      const height = Math.max(1, Math.floor(window.innerHeight * dpr))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      aspect = width / height
      gl.viewport(0, 0, width, height)
    }

    const drawFrame = (now) => {
      const elapsed = prefersReduced ? 4.2 : (now - startTime) * 0.001
      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.06
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.06
      scrollBoost *= 0.94

      gl.uniform1f(uTime, elapsed)
      gl.uniform1f(uScroll, Math.min(scrollBoost, 1.2))
      gl.uniform1f(uAspect, aspect)
      gl.uniform2f(uMouse, mouseCurrent.x, mouseCurrent.y)
      gl.drawArrays(gl.TRIANGLES, 0, 6)

      if (!prefersReduced && !document.hidden) {
        rafId = requestAnimationFrame(drawFrame)
      } else {
        rafId = 0
      }
    }

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    const handlePointerMove = (e) => {
      mouseTarget.x = e.clientX / Math.max(1, window.innerWidth)
      mouseTarget.y = 1 - e.clientY / Math.max(1, window.innerHeight)
    }

    const handleScroll = () => {
      scrollBoost = Math.min(scrollBoost + 0.04, 1.2)
    }

    const handleVisibility = () => {
      if (!document.hidden && !prefersReduced) {
        startLoop()
      }
    }

    const handleMotionPref = (e) => {
      prefersReduced = e.matches
      if (prefersReduced) {
        if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
        drawFrame(performance.now())
      } else {
        startLoop()
      }
    }

    resize()
    drawFrame(performance.now())
    if (!prefersReduced) {
      startLoop()
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    reducedMotionQuery.addEventListener('change', handleMotionPref)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('visibilitychange', handleVisibility)
      reducedMotionQuery.removeEventListener('change', handleMotionPref)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none select-none overflow-hidden bg-background"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <BackdropPattern className="absolute inset-0 w-full h-full object-cover opacity-80" />
    </div>
  )
}
