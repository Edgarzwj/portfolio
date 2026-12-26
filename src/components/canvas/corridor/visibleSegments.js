// Match the corridor's existing visible range so far segments are unmounted,
// rather than leaving their animations, audio and hit targets active.
export function visibleSegments(cameraZ, segmentLength) {
    const position = Math.floor((10 - cameraZ) / segmentLength);

    return [position - 1, position, position + 1].filter((segment) => {
        const start = 10 - segment * segmentLength;
        return cameraZ >= start - segmentLength - 5 && cameraZ <= start + 30;
    });
}
