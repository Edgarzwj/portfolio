import { useTexture } from '@react-three/drei';
import {
    ABOUT_TEXTURES,
    CONTACT_TEXTURES,
    GALLERY_TEXTURES,
    STUDIO_TEXTURES,
    filterTexturesByDevice,
} from '../../../config/texturePreloadList';

export const roomLoaders = {
    'THE GALLERY': () => import('../rooms/Gallery/GalleryRoom'),
    'THE STUDIO': () => import('../rooms/Studio/StudioRoom'),
    'THE ABOUT': () => import('../rooms/About/AboutRoom'),
    "LET'S CONNECT": () => import('../rooms/Contact/ContactRoom'),
};

const texturesByRoom = {
    'THE GALLERY': GALLERY_TEXTURES,
    'THE STUDIO': STUDIO_TEXTURES,
    'THE ABOUT': ABOUT_TEXTURES,
    "LET'S CONNECT": CONTACT_TEXTURES,
};

export function prepareRoom(label) {
    const load = roomLoaders[label];
    if (!load) return;

    // Start this room's downloads while the camera is aligning with its door.
    // The lazy component will report a failed import through its error boundary.
    load().catch(() => {});
    filterTexturesByDevice(texturesByRoom[label], window.matchMedia('(hover: hover)').matches)
        .forEach(path => useTexture.preload(path));
}
