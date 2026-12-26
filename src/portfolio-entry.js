const view = new URLSearchParams(window.location.search).get('view');
const isLegacyRoomLink = window.location.hash.startsWith('#/');

function openExhibit() {
    const landing = document.getElementById('portfolio-front');
    const controls = document.getElementById('portfolio-exhibit-controls');
    const opening = document.getElementById('exhibit-opening');
    landing.hidden = true;
    controls.hidden = false;

    import('./main.jsx').then(() => {
        opening.hidden = true;
    }).catch((error) => {
        console.error('Could not load the 3D exhibit', error);
        controls.hidden = true;
        landing.hidden = false;
        document.getElementById('exhibit-error').hidden = false;
    });
}

if (view === '3d' || isLegacyRoomLink) {
    openExhibit();
}
