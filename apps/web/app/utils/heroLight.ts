import { WebGLRenderer, Scene, Mesh, PlaneGeometry, ShaderMaterial, Camera, Vector2 } from 'three'
import fragmentShader from './hero.frag?raw'

export function mountLight(host: HTMLElement) {
  const renderer = new WebGLRenderer({ powerPreference: 'low-power' })
  const scene = new Scene()
  const camera = new Camera()
  const viewport = new Vector2()
  const hero = host.closest('section') ?? host
  const target = new Vector2()
  const pointer = new Vector2()
  let active = false
  const uniforms = {
    pointer: { value: pointer },
    focus: { value: 0 },
    clock: { value: 0 },
    viewport: { value: viewport },
  }
  const material = new ShaderMaterial({
    uniforms,
    fragmentShader,
    vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  })
  const plane = new PlaneGeometry(2, 2)
  scene.add(new Mesh(plane, material))
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let visible = false,
    frame = 0,
    last = 0
  const draw = () => renderer.render(scene, camera)
  function tick(now: number) {
    if (now - last >= (active || uniforms.focus.value > 0.01 ? 15 : 32)) {
      const dt = Math.min(now - last, 64) / 1000
      uniforms.clock.value += dt
      pointer.lerp(target, 1 - Math.exp(-dt / 0.21))
      const fade = 1 - Math.exp(-dt / (active ? 0.38 : 0.55))
      uniforms.focus.value += (Number(active) - uniforms.focus.value) * fade
      last = now
      draw()
    }
    frame = requestAnimationFrame(tick)
  }
  function sync() {
    cancelAnimationFrame(frame)
    if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick)
    else {
      active = false
      uniforms.focus.value = 0
      draw()
    }
  }
  function move(event: PointerEvent) {
    if (!visible || motion.matches || event.pointerType !== 'mouse') return
    const bounds = host.getBoundingClientRect()
    target.set(event.clientX - bounds.left, event.clientY - bounds.top)
    if (!active && uniforms.focus.value < 0.01) pointer.copy(target)
    active = true
  }
  function leave() {
    active = false
  }
  function renderAtHostSize() {
    viewport.set(host.clientWidth, host.clientHeight)
    renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 800 ? 1 : 1.5))
    renderer.setSize(viewport.x, viewport.y, false)
    draw()
  }
  const resize = new ResizeObserver(renderAtHostSize)
  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    sync()
  })
  renderAtHostSize()
  host.append(renderer.domElement)
  resize.observe(host)
  observer.observe(host)
  motion.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  const events = new AbortController()
  const options = { signal: events.signal }
  hero.addEventListener('pointermove', move, options)
  hero.addEventListener('pointerleave', leave, options)
  window.addEventListener('blur', leave, options)
  window.addEventListener('scroll', leave, options)
  return () => {
    events.abort()
    cancelAnimationFrame(frame)
    observer.disconnect()
    resize.disconnect()
    motion.removeEventListener('change', sync)
    document.removeEventListener('visibilitychange', sync)
    plane.dispose()
    material.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
