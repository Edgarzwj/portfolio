import{r,V as m,m as f}from"./index-Bcs9OvXQ.js";const y=(a={})=>{const{dirX:n=-1,dirY:s=0,dirZ:l=.1,startDist:u=-5,endDist:c=55,noiseAxes:i="yz"}=a,e=r.useMemo(()=>({uPaintProgress:{value:0},uRoomOrigin:{value:new m(0,0,0)}}),[]),t=i==="xz"?"localPos.xz":i==="xy"?"localPos.xy":"localPos.yz",d=t;return{onBeforeCompile:r.useMemo(()=>o=>{o.uniforms.uPaintProgress=e.uPaintProgress,o.uniforms.uRoomOrigin=e.uRoomOrigin,o.vertexShader=`
            varying vec3 vWorldPositionColor;
            ${o.vertexShader}
        `,o.vertexShader=o.vertexShader.replace("#include <worldpos_vertex>",`
            #include <worldpos_vertex>
            vWorldPositionColor = (modelMatrix * vec4(position, 1.0)).xyz;
            `),o.fragmentShader=`
            uniform float uPaintProgress;
            uniform vec3 uRoomOrigin;
            varying vec3 vWorldPositionColor;
            ${o.fragmentShader}
        `,o.fragmentShader=o.fragmentShader.replace("#include <common>",`
            #include <common>

            // Simple 2D noise
            float paintHash(vec2 p) {
                return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
            }
            float paintNoise(vec2 x) {
                vec2 i = floor(x); vec2 f = fract(x);
                float a = paintHash(i);
                float b = paintHash(i + vec2(1.0, 0.0));
                float c = paintHash(i + vec2(0.0, 1.0));
                float d = paintHash(i + vec2(1.0, 1.0));
                vec2 u = f * f * (3.0 - 2.0 * f);
                return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
            }
            `),o.fragmentShader=o.fragmentShader.replace("#include <dithering_fragment>",`
            #include <dithering_fragment>

            // === KIERUNEK ZAMALOWYWANIA ===
            // Compute position relative to room origin so the effect works
            // regardless of which corridor segment (chunk) the room is in
            vec3 localPos = vWorldPositionColor - uRoomOrigin;

            vec3 revealDir = normalize(vec3(${n.toFixed(1)}, ${s.toFixed(1)}, ${l.toFixed(1)}));

            // Mapowanie postępu na odległość wzdłuż wektora
            float startDist = ${u.toFixed(1)}; 
            float endDist = ${c.toFixed(1)};
            float targetDist = mix(startDist, endDist, uPaintProgress);
            
            // Odległość pixela wzdłuż wybranego kierunku (relative to room origin)
            float distFromPlane = targetDist - dot(localPos, revealDir);
            
            // Szum — noise sampling axes configured per room
            float n = paintNoise(${t} * 2.0) * 2.0;
            float n2 = paintNoise(${d} * 8.0) * 0.5;
            float combinedNoise = n + n2;

            // Modulacja granicy szumem
            float boundary = distFromPlane + combinedNoise;

            // Give a generous margin before discarding to allow a ragged edge
            if (boundary < 0.0) {
                discard;
            }

            // Create a glowing "wet paint" edge
            float glow = smoothstep(2.0, 0.0, boundary);
            
            // Brighten edge to look like fresh digital paint
            if (uPaintProgress < 0.999 && boundary < 2.0) {
                gl_FragColor.rgb += vec3(glow * 0.4, glow * 0.5, glow * 0.7);
            }
            `)},[e]),uniformsData:e,animatePaint:(o=0,g=2.5)=>{f.to(e.uPaintProgress,{value:1,duration:g,delay:o,ease:"power2.inOut",overwrite:"auto"})},resetPaint:()=>{e.uPaintProgress.value=0},updateRoomOrigin:o=>{o?.current&&o.current.getWorldPosition(e.uRoomOrigin.value)},transparent:!0,needsUpdate:!0}};export{y as u};
