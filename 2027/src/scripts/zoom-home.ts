const ZOOM_MS = 1250;
const ZOOM_EASE = 'cubic-bezier(.2, .7, .2, 1)';

export function zoomOutToHome(event: Event) {
    event.preventDefault();
    if (document.documentElement.dataset.zooming === '1') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.location.href = '/';
        return;
    }

    document.documentElement.dataset.zooming = '1';
    document.querySelector('.project-detail-page')?.classList.add('is-zooming-home');
    document.querySelector('.projects-section')?.classList.add('is-zooming-home');

    const mosaic = document.querySelector<HTMLElement>('.projects-mosaic');
    if (mosaic) {
        const current = getComputedStyle(mosaic).transform;
        mosaic.style.animation = 'none';
        mosaic.style.transition = 'none';
        mosaic.style.transform = !current || current === 'none' ? 'scale(4.5)' : current;
        mosaic.getBoundingClientRect();
        requestAnimationFrame(() => {
            mosaic.style.transition = `transform ${ZOOM_MS}ms ${ZOOM_EASE}`;
            mosaic.style.transform = 'scale(1)';
        });
    }

    window.setTimeout(() => {
        try {
            sessionStorage.setItem('arrived-from-zoom', '1');
        } catch {
            /* private mode */
        }
        window.location.href = '/';
    }, ZOOM_MS);
}
