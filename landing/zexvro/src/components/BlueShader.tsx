import { useEffect, useRef } from 'react';

const VERTEX = `
attribute vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`;

const FRAGMENT = `
precision mediump float;
uniform vec2 uResolution;
uniform float uTime;

float noise(vec2 p) {
  return sin(p.x * 1.7 + sin(p.y * 1.3)) * sin(p.y * 1.9 + cos(p.x * 1.2));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = (gl_FragCoord.xy - uResolution * 0.5) / uResolution.y;
  p.x -= 0.4;
  p = mat2(0.86, -0.51, 0.51, 0.86) * p;
  float t = uTime * 0.12;
  float warp = noise(p * 1.8 + vec2(t, -t * 0.6));
  float bend = p.y + 0.19 * sin(p.x * 3.0 + t) + warp * 0.12;
  float folds = sin(bend * 10.0 - p.x * 1.9 + t * 0.6);
  float silk = pow(max(0.0, folds * 0.5 + 0.5), 3.6);
  float rim = pow(max(0.0, sin(bend * 10.0 - p.x * 1.9 + t * 0.6 + 0.5)), 18.0);
  float envelope = exp(-abs(bend) * 3.0) * exp(-pow((p.x - 0.25) * 0.8, 2.0));
  vec3 blue = vec3(0.025, 0.1, 0.62) * (0.16 + silk * 1.25);
  blue += vec3(0.13, 0.29, 1.0) * rim * 0.48;
  blue *= envelope;
  blue *= smoothstep(0.0, 0.2, uv.y) * (0.65 + 0.35 * uv.x);
  gl_FragColor = vec4(blue, 1.0);
}
`;

/** A single shader pass, with no Three.js runtime. Stop drawing when it leaves the screen. */
export function BlueShader({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;

    const shaders: WebGLShader[] = [];
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Shader unavailable');
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Shader unavailable');
      return shader;
    };
    const program = gl.createProgram();
    if (!program) return;
    try {
      gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Shader unavailable');
    } catch {
      shaders.forEach((shader) => gl.deleteShader(shader));
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, 'uResolution');
    const time = gl.getUniformLocation(program, 'uTime');

    let frame = 0;
    let visible = true;
    let previous = 0;
    let elapsed = 0;
    let dirty = true;
    const render = (now: number) => {
      if (!visible || document.hidden) { frame = 0; return; }
      frame = requestAnimationFrame(render);
      if (now - previous < 1000 / 30) return;
      const delta = previous ? Math.min((now - previous) / 1000, 0.1) : 0;
      previous = now;
      if (pausedRef.current && !dirty) return;
      if (!pausedRef.current) elapsed += delta;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const width = Math.round(canvas.clientWidth * dpr * 0.75);
      const height = Math.round(canvas.clientHeight * dpr * 0.75);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.useProgram(program);
      gl.uniform2f(resolution, width, height);
      gl.uniform1f(time, elapsed + 4);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = '1';
      dirty = false;
    };
    const start = () => {
      if (!frame && visible && !document.hidden) { previous = 0; frame = requestAnimationFrame(render); }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); });
    observer.observe(canvas);
    const resize = new ResizeObserver(() => { dirty = true; start(); });
    resize.observe(canvas);
    document.addEventListener('visibilitychange', start);
    start();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener('visibilitychange', start);
      gl.deleteBuffer(buffer);
      shaders.forEach((shader) => gl.deleteShader(shader));
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[800px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent)] md:h-[1000px]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_30%,#112359_0%,transparent_60%)] opacity-50" />
      <canvas ref={canvasRef} data-hero-shader className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.35),transparent_65%)]" />
    </div>
  );
}
