'use client';

import { useEffect, useRef, useState } from 'react';
import type p5 from 'p5';

// Ring field adapted from Butter's MIT-licensed Wrapped year-card reference.
// See public/wrapped/BUTTER-LICENSE.txt. Text and all controls remain in the DOM.
const vertex = `precision highp float;
attribute vec3 aPosition; attribute vec2 aTexCoord;
uniform mat4 uModelViewMatrix; uniform mat4 uProjectionMatrix;
varying vec2 vUv;
void main(){ vUv=aTexCoord; gl_Position=uProjectionMatrix*uModelViewMatrix*vec4(aPosition,1.0); }`;
const fragment = `precision highp float;
varying vec2 vUv; uniform float uTime;
void main(){
  float px=(vUv.x-.5)*.5625; float py=vUv.y-.5;
  float r0=.17; float sp=(.5-r0)/4.5;
  float s=length(vec2(px/1.35,py));
  float cyc=(s-r0)/sp;
  float rings=.5+.5*cos((cyc-uTime*.14)*6.2831);
  float w=.045+max(s-r0,0.)*.95;
  float cres=exp(-pow(px/w,2.)*1.4);
  float mask=smoothstep(r0-.03,r0+.02,s);
  float v=clamp(pow(rings,1.2)*cres*mask,0.,1.)*3.;
  vec3 col=mix(vec3(.067,.078,.067),vec3(.09,.30,.22),clamp(v,0.,1.));
  col=mix(col,vec3(.86,.93,.95),clamp(v-1.,0.,1.));
  col=mix(col,vec3(.95,.79,.45),clamp(v-2.,0.,1.));
  gl_FragColor=vec4(col,1.);
}`;

export function YearRings({ elapsedMs, quiet }: { elapsedMs: number; quiet: boolean }) {
  const host = useRef<HTMLDivElement>(null), instance = useRef<p5 | null>(null), time = useRef(elapsedMs);
  const [ready, setReady] = useState(false);
  time.current = elapsedMs;
  useEffect(() => {
    if (quiet || !host.current) return;
    let disposed = false;
    let owned: p5 | null = null;
    const fail = () => { if (!disposed) setReady(false); };
    import('p5').then(({ default: P5 }) => {
      if (disposed || !host.current) return;
      owned = new P5(p => {
        let shader: p5.Shader;
        p.setup = () => {
          if (disposed) return;
          try {
            p.pixelDensity(Math.min(window.devicePixelRatio || 1, 2));
            const renderer = p.createCanvas(360, 640, p.WEBGL);
            renderer.elt.setAttribute('aria-hidden', 'true');
            renderer.elt.addEventListener('webglcontextlost', fail);
            p.noLoop(); p.noStroke();
            shader = p.createShader(vertex, fragment);
            setReady(true);
          } catch { p.noLoop(); fail(); }
        };
        p.draw = () => {
          if (!shader) return;
          try { p.shader(shader); shader.setUniform('uTime', time.current / 1000); p.plane(360, 640); }
          catch { fail(); p.noLoop(); }
        };
      }, host.current);
      instance.current = owned;
    }).catch(fail);
    return () => { disposed = true; owned?.remove(); instance.current = null; };
  }, [quiet]);
  useEffect(() => { if (!quiet && ready) void instance.current?.redraw(); }, [elapsedMs, quiet, ready]);
  return <div className={`year-rings ${ready && !quiet ? 'canvas-ready' : ''}`} aria-hidden="true"><div className="ring-fallback"/><div ref={host} className="ring-canvas"/></div>;
}
