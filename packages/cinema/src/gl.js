import { HEAD, POST, TAIL } from './shader.js';

/** Lapis, gold and clay: the light every film starts from. A film may override any of these. */
export const PALETTE = {
  cA: [0.003, 0.008, 0.055],
  cB: [0.016, 0.05, 0.3],
  cM: [1, 0.66, 0.28],
  cK: [3.1, 1.75, 0.78],
  cF: [0.2, 0.32, 0.95],
  cS: [1, 1, 1],
};

const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const SCENE_UNIFORMS = ['R', 'off', 'cp', 'ct', 'fov', 'sx', 'T', 'key', 'foc', 'dim', ...Object.keys(PALETTE)];
const POST_UNIFORMS = ['R', 'T', 'S'];

const compile = (gl, source) => {
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, source]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, 'a');
  gl.linkProgram(program);
  return program;
};

/**
 * Two-pass renderer for one scene. Compiling happens off the main thread where the
 * browser allows it, so `ready` turns true some time after creation.
 */
export function createRenderer(canvas, scene, { palette = {}, onReady = () => {}, onError = () => {}, preserve = false } = {}) {
  const gl = canvas.getContext('webgl', {
    alpha: false, antialias: false, depth: false, powerPreference: 'high-performance', preserveDrawingBuffer: preserve,
  });
  if (!gl) return null;

  const colours = { ...PALETTE, ...scene.palette, ...palette };
  let passes = null;
  let target = null;
  let generation = 0;
  let timer = 0;

  const build = () => {
    const mine = ++generation;
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const pending = [
      { program: compile(gl, HEAD + scene.glsl + TAIL), names: SCENE_UNIFORMS },
      { program: compile(gl, POST), names: POST_UNIFORMS },
    ];
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const settle = () => {
      if (mine !== generation || gl.isContextLost()) return;
      if (parallel && pending.some(p => !gl.getProgramParameter(p.program, parallel.COMPLETION_STATUS_KHR))) {
        timer = setTimeout(settle, 50);
        return;
      }
      for (const p of pending) {
        if (gl.getProgramParameter(p.program, gl.LINK_STATUS)) continue;
        const log = gl.getAttachedShaders(p.program).map(s => gl.getShaderInfoLog(s)).join('\n');
        onError(new Error(log || 'The film shader did not link'));
        return;
      }
      passes = pending.map(p => ({
        program: p.program,
        at: Object.fromEntries(p.names.map(n => [n, gl.getUniformLocation(p.program, n)])),
      }));
      onReady();
    };
    settle();
  };

  const surface = (w, h) => {
    if (target && target.w === w && target.h === h) return target;
    const texture = target ? target.texture : gl.createTexture();
    const buffer = target ? target.buffer : gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const [name, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ]) gl.texParameteri(gl.TEXTURE_2D, name, value);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    target = { w, h, texture, buffer };
    return target;
  };

  const lost = e => { e.preventDefault(); generation++; passes = null; target = null; };
  const restored = () => build();
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  build();

  return {
    get ready() { return Boolean(passes); },

    /** `scale` is the ray-marched resolution in css pixels; the finishing pass runs sharper. */
    draw({ camera, target: look, lens, state, light, focus, offset, dim = 0, time = 0 }, { width, height, scale = 0.6, ratio = 1 }) {
      if (!passes) return false;
      const outW = Math.max(1, Math.round(width * Math.min(1.5, ratio)));
      const outH = Math.max(1, Math.round(height * Math.min(1.5, ratio)));
      if (canvas.width !== outW || canvas.height !== outH) { canvas.width = outW; canvas.height = outH; }
      const inner = surface(Math.max(1, Math.round(width * scale * ratio)), Math.max(1, Math.round(height * scale * ratio)));
      const [film, finish] = passes;

      gl.bindFramebuffer(gl.FRAMEBUFFER, inner.buffer);
      gl.viewport(0, 0, inner.w, inner.h);
      gl.useProgram(film.program);
      gl.uniform2f(film.at.R, inner.w, inner.h);
      gl.uniform2f(film.at.off, offset[0], offset[1]);
      gl.uniform3fv(film.at.cp, camera);
      gl.uniform3fv(film.at.ct, look);
      gl.uniform1f(film.at.fov, lens);
      gl.uniform1f(film.at.sx, state);
      gl.uniform1f(film.at.T, time % 200);
      gl.uniform1f(film.at.key, light);
      gl.uniform1f(film.at.foc, focus);
      gl.uniform1f(film.at.dim, dim);
      for (const name of Object.keys(PALETTE)) gl.uniform3fv(film.at[name], colours[name]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, outW, outH);
      gl.useProgram(finish.program);
      gl.bindTexture(gl.TEXTURE_2D, inner.texture);
      gl.uniform1i(finish.at.S, 0);
      gl.uniform2f(finish.at.R, outW, outH);
      gl.uniform1f(finish.at.T, time % 200);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },

    destroy() {
      generation++;
      clearTimeout(timer);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      passes = null;
    },
  };
}
