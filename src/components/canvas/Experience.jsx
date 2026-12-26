import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { entranceTextures } from '../../config/texturePreloadList';
import { useScene } from '../../context/SceneContext';
import useInfiniteCamera from '../../hooks/useInfiniteCamera';
import { isTouchDevice } from '../../utils/deviceDetect';
import EmptyCorridor from './entrance/EmptyCorridor';
import EntranceDoors from './entrance/EntranceDoors';
import LanguageFrame from './entrance/LanguageFrame';
import SignSystem from './entrance/SignSystem';
import SceneLoadBoundary from './SceneLoadBoundary';

const ENTRANCE_Z = 22;
const loadCorridor = () => import('./corridor/InfiniteCorridorManager');
const Corridor = lazy(loadCorridor);

entranceTextures(isTouchDevice() || window.innerWidth < 1000).forEach(path => useTexture.preload(path));

function SceneReady({ onReady }) {
    useEffect(() => { onReady(); }, [onReady]);
    return null;
}

function prepareCorridor() {
    // Warm the next assets on hover without mounting the hallway behind the door.
    loadCorridor().catch(() => {});
}

export default function Experience({ onSceneReady }) {
    const { hasEntered, markEntered, enterRoom, isTeleporting, isInRoom, setSceneLoadNotice } = useScene();
    const { camera } = useThree();
    const [corridorRequested, setCorridorRequested] = useState(false);
    const [corridorReady, setCorridorReady] = useState(false);
    const corridorControlEnabled = hasEntered && !isTeleporting && !isInRoom;

    const { setCameraOverride } = useInfiniteCamera({
        segmentLength: 80,
        scrollSpeed: 0.025,
        parallaxIntensity: 0.4,
        smoothing: 0.06,
        scrollEnabled: corridorControlEnabled,
        parallaxEnabled: corridorControlEnabled,
    });

    const requestCorridor = useCallback(() => {
        setCorridorRequested(true);
        setSceneLoadNotice('corridorLoading');
    }, [setSceneLoadNotice]);

    const corridorMounted = useCallback(() => {
        setCorridorReady(true);
        setSceneLoadNotice(null);
    }, [setSceneLoadNotice]);

    const corridorFailed = useCallback((error) => {
        console.error('Could not load the corridor', error);
        setSceneLoadNotice('corridorError');
    }, [setSceneLoadNotice]);

    return (
        <>
            {!hasEntered && (
                <>
                    <EmptyCorridor camera={camera} />
                    <EntranceDoors
                        position={[0, 0, ENTRANCE_Z]}
                        onPrepare={prepareCorridor}
                        onRequest={requestCorridor}
                        corridorReady={corridorReady}
                        onComplete={markEntered}
                    />
                    <SignSystem position={[0, 0, ENTRANCE_Z]} />
                    <LanguageFrame position={[3.5, 1.9, 22.5]} />
                    <SceneReady onReady={onSceneReady} />
                </>
            )}

            {corridorRequested && (
                <SceneLoadBoundary onError={corridorFailed}>
                    <Suspense fallback={null}>
                        <Corridor
                            onDoorEnter={enterRoom}
                            entering={!hasEntered}
                            setCameraOverride={setCameraOverride}
                        />
                        <SceneReady onReady={corridorMounted} />
                    </Suspense>
                </SceneLoadBoundary>
            )}
        </>
    );
}
