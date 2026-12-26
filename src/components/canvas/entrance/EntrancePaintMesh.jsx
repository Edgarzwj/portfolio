import { useEffect, useRef } from 'react';
import { Color, Mesh } from 'three';
import gsap from 'gsap';

const SKETCH_TINT = '#e0e0e0';
const MASK_SIZE = 128;
const hitMasks = new WeakMap();

function getHitMask(texture) {
    if (!hitMasks.has(texture)) {
        const canvas = document.createElement('canvas');
        canvas.width = MASK_SIZE;
        canvas.height = MASK_SIZE;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        if (context) {
            context.drawImage(texture.image, 0, 0, MASK_SIZE, MASK_SIZE);
            hitMasks.set(texture, context.getImageData(0, 0, MASK_SIZE, MASK_SIZE).data);
        } else {
            hitMasks.set(texture, null);
        }
    }
    return hitMasks.get(texture);
}

export default function EntrancePaintMesh({
    texture, tint, size, fullHitArea = false, alphaTest = 0.01, depthWrite = false,
    onHoverIn, onHoverOut, ...meshProps
}) {
    const material = useRef(null);
    const hovered = useRef(false);

    useEffect(() => {
        const color = material.current.color;
        return () => gsap.killTweensOf(color);
    }, []);

    function raycast(raycaster, hits) {
        const start = hits.length;
        Mesh.prototype.raycast.call(this, raycaster, hits);
        if (fullHitArea || hits.length === start) return;

        // The tree and hanging mouse share a large transparent texture area.
        // Ignore transparent pixels so they cannot cover the door or each other.
        const mask = getHitMask(texture);
        if (!mask) return;
        for (let index = hits.length - 1; index >= start; index--) {
            const { x, y } = hits[index].uv;
            const column = Math.min(MASK_SIZE - 1, Math.floor(x * MASK_SIZE));
            const row = Math.min(MASK_SIZE - 1, Math.floor((texture.flipY ? 1 - y : y) * MASK_SIZE));
            const alpha = mask[(row * MASK_SIZE + column) * 4 + 3];
            if (alpha < 20) hits.splice(index, 1);
        }
    }

    function setPainted(painted) {
        const color = material.current.color;
        const target = new Color(painted ? tint : SKETCH_TINT);
        gsap.to(color, {
            r: target.r,
            g: target.g,
            b: target.b,
            duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.2,
            overwrite: true,
        });
    }

    return (
        <mesh
            {...meshProps}
            raycast={raycast}
            onPointerOver={(event) => {
                if (event.pointerType === 'touch') return;
                event.stopPropagation();
                hovered.current = true;
                setPainted(true);
                onHoverIn?.();
            }}
            onPointerOut={() => {
                if (!hovered.current) return;
                hovered.current = false;
                setPainted(false);
                onHoverOut?.();
            }}
        >
            <planeGeometry args={size} />
            <meshBasicMaterial
                ref={material}
                color={SKETCH_TINT}
                map={texture}
                transparent
                alphaTest={alphaTest}
                depthWrite={depthWrite}
            />
        </mesh>
    );
}
