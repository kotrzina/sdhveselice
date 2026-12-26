import {MouseEvent as ReactMouseEvent, RefObject, TouchEvent, useCallback, useEffect, useRef, useState} from "react";

type Props = {
    containerRef: RefObject<HTMLDivElement | null>;
};

const MIN_SWIPE_PX = 50;
const SWIPE_CLICK_MS = 500;

const Lightbox = ({containerRef}: Props) => {
    const [images, setImages] = useState<string[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isOpen, setIsOpen] = useState(false);

    const overlayRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const openerRef = useRef<HTMLAnchorElement | null>(null);
    const touchStartRef = useRef<{x: number, y: number} | null>(null);
    const swipedAtRef = useRef<number | null>(null);

    const close = useCallback(() => {
        setIsOpen(false);
    }, []);

    const prev = useCallback(() => {
        setCurrentIndex(i => (i > 0 ? i - 1 : images.length - 1));
    }, [images.length]);

    const next = useCallback(() => {
        setCurrentIndex(i => (i < images.length - 1 ? i + 1 : 0));
    }, [images.length]);

    // The article is static HTML, so the handlers are attached from here.
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const links = Array.from(container.querySelectorAll<HTMLAnchorElement>(".gallery a"));
        setImages(links.map(link => link.href));

        const handlers = links.map((link, index) => {
            const handler = (e: MouseEvent) => {
                // Leave "open in a new tab" and similar clicks to the browser.
                if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                openerRef.current = link;
                setCurrentIndex(index);
                setIsOpen(true);
            };
            link.addEventListener("click", handler);
            return {link, handler};
        });

        return () => {
            handlers.forEach(({link, handler}) => {
                link.removeEventListener("click", handler);
            });
        };
    }, [containerRef]);

    useEffect(() => {
        if (!isOpen) return;

        closeButtonRef.current?.focus();

        return () => {
            openerRef.current?.focus({preventScroll: true});
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;

        const moveFocus = (step: 1 | -1) => {
            const buttons = Array.from(overlayRef.current?.querySelectorAll("button") ?? []);
            const focused = buttons.findIndex(button => button === document.activeElement);
            // Focus is outside the buttons after a click on the image; start from the first or the last one then.
            const target = focused === -1 && step === -1 ? -1 : focused + step;
            buttons.at(target % buttons.length)?.focus();
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
            else if (e.key === "ArrowLeft") prev();
            else if (e.key === "ArrowRight") next();
            else if (e.key === "Tab") {
                e.preventDefault();
                moveFocus(e.shiftKey ? -1 : 1);
            }
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, close, prev, next]);

    useEffect(() => {
        if (!isOpen || images.length < 2) return;

        [currentIndex - 1, currentIndex + 1].forEach(index => {
            new Image().src = images[(index + images.length) % images.length];
        });
    }, [isOpen, currentIndex, images]);

    if (!isOpen || images.length === 0) return null;

    const handleTouchStart = (e: TouchEvent) => {
        swipedAtRef.current = null;
        // A second finger cancels the gesture; a new one starts only after all fingers are lifted.
        touchStartRef.current = e.touches.length === 1
            ? {x: e.touches[0].clientX, y: e.touches[0].clientY}
            : null;
    };

    const handleTouchEnd = (e: TouchEvent) => {
        const start = touchStartRef.current;
        touchStartRef.current = null;
        if (!start) return;

        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) < MIN_SWIPE_PX || Math.abs(dx) <= 1.5 * Math.abs(dy)) return;

        swipedAtRef.current = e.timeStamp;
        if (dx < 0) next();
        else prev();
    };

    const handleTouchCancel = () => {
        touchStartRef.current = null;
    };

    // Some browsers send a click after a swipe; it must neither close the overlay nor press a button.
    const ignoreClickAfterSwipe = (e: ReactMouseEvent) => {
        const swipedAt = swipedAtRef.current;
        swipedAtRef.current = null;
        if (swipedAt !== null && e.timeStamp - swipedAt < SWIPE_CLICK_MS) e.stopPropagation();
    };

    return (
        <div
            ref={overlayRef}
            className="lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Fotogalerie"
            onClickCapture={ignoreClickAfterSwipe}
            onClick={close}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
        >
            <button ref={closeButtonRef} className="lightbox-close" onClick={close} aria-label="Zavřít">
                &times;
            </button>

            {images.length > 1 && (
                <>
                    <button
                        className="lightbox-nav lightbox-prev"
                        onClick={e => { e.stopPropagation(); prev(); }}
                        aria-label="Předchozí"
                    >
                        &#8249;
                    </button>
                    <button
                        className="lightbox-nav lightbox-next"
                        onClick={e => { e.stopPropagation(); next(); }}
                        aria-label="Další"
                    >
                        &#8250;
                    </button>
                </>
            )}

            <img
                className="lightbox-image"
                src={images[currentIndex]}
                alt={`Fotka ${currentIndex + 1} z ${images.length}`}
                onClick={e => e.stopPropagation()}
            />

            <div className="lightbox-counter" aria-live="polite">
                {currentIndex + 1} / {images.length}
            </div>
        </div>
    );
};

export default Lightbox;
