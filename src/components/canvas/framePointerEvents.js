import { events } from '@react-three/fiber';

export function latestFrameQueue(consume, requestFrame, cancelFrame) {
    let frame = null;
    let latest;

    function drain() {
        frame = null;
        const value = latest;
        latest = undefined;
        consume(value);
    }

    return {
        push(value) {
            latest = value;
            if (frame === null) frame = requestFrame(drain);
        },
        flush() {
            if (frame === null) return;
            cancelFrame(frame);
            drain();
        },
        cancel() {
            if (frame !== null) cancelFrame(frame);
            frame = null;
            latest = undefined;
        },
    };
}

export function framePointerEvents(store) {
    const manager = events(store);
    const native = manager.handlers;
    let queuedOffset = null;

    const queue = latestFrameQueue((input) => {
        queuedOffset = input;
        try {
            native.onPointerMove(input.event);
        } finally {
            queuedOffset = null;
        }
    }, requestAnimationFrame, cancelAnimationFrame);

    return {
        ...manager,
        compute(event, state, previous) {
            if (!queuedOffset || event !== queuedOffset.event) {
                manager.compute(event, state, previous);
                return;
            }
            state.pointer.set(
                queuedOffset.x / state.size.width * 2 - 1,
                -(queuedOffset.y / state.size.height) * 2 + 1,
            );
            state.raycaster.setFromCamera(state.pointer, state.camera);
        },
        handlers: {
            ...native,
            onPointerMove(event) {
                if (event.pointerType === 'mouse' && event.buttons === 0) {
                    // Offset coordinates are relative to the event target during dispatch.
                    queue.push({ event, x: event.offsetX, y: event.offsetY });
                } else {
                    queue.flush();
                    native.onPointerMove(event);
                }
            },
            onPointerDown(event) { queue.flush(); native.onPointerDown(event); },
            onPointerLeave(event) { queue.cancel(); native.onPointerLeave(event); },
            onPointerCancel(event) { queue.cancel(); native.onPointerCancel(event); },
        },
        disconnect() {
            queue.cancel();
            manager.disconnect();
        },
    };
}
