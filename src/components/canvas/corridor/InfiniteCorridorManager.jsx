import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import {
    CORRIDOR_TEXTURES,
    UI_TEXTURES,
    filterTexturesByDevice,
} from '../../../config/texturePreloadList';
import CorridorSegment, { SEGMENT_LENGTH } from './CorridorSegment';
import AmbientDust from './AmbientDust';
import TeleportRoom from './TeleportRoom';
import { visibleSegments } from './visibleSegments';

const corridorTextures = filterTexturesByDevice(
    [...CORRIDOR_TEXTURES, ...UI_TEXTURES],
    window.matchMedia('(hover: hover)').matches,
);
corridorTextures.forEach(path => useTexture.preload(path));

export default function InfiniteCorridorManager({ onDoorEnter, entering, setCameraOverride }) {
    const { camera } = useThree();
    const [segments, setSegments] = useState(() => visibleSegments(camera.position.z, SEGMENT_LENGTH));
    const lastZ = useRef(camera.position.z);
    const active = useRef(segments);

    useFrame(() => {
        const z = camera.position.z;
        if (lastZ.current === z) return;
        lastZ.current = z;

        const next = visibleSegments(z, SEGMENT_LENGTH);
        if (next.length === active.current.length && next.every((segment, i) => segment === active.current[i])) return;

        active.current = next;
        setSegments(next);
    });

    return (
        <>
            <AmbientDust />
            {segments.map(segment => (
                <CorridorSegment
                    key={segment}
                    segmentIndex={segment}
                    onDoorEnter={onDoorEnter}
                    hideSegmentDoors={entering && segment === -1}
                    zClip={entering && segment === -1 ? 22 : 100000}
                    setCameraOverride={setCameraOverride}
                />
            ))}
            <TeleportRoom />
        </>
    );
}
