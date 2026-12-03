
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type PortfolioIntroProps = {
    children: ReactNode;
};

export default function PortfolioIntro({
    children,
}: PortfolioIntroProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [finished, setFinished] = useState(false);
    const [exiting, setExiting] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");

        if (!canvas || !context) return;

        const width = 460;
        const height = 560;

        canvas.width = width;
        canvas.height = height;

        const image = new Image();
        image.src = "/mano-portrait.webp";

        let animationFrame = 0;
        let startTime = 0;
        let timeoutId: number | undefined;
        let cancelled = false;

        const duration = 3600;

        image.onload = () => {
            if (cancelled) return;

            const imageCanvas = document.createElement("canvas");
            imageCanvas.width = width;
            imageCanvas.height = height;

            const imageContext = imageCanvas.getContext("2d", {
                willReadFrequently: true,
            });

            if (!imageContext) {
                setFinished(true);
                return;
            }

            const scale = Math.min(
                width / image.width,
                height / image.height
            );

            const drawWidth = image.width * scale;
            const drawHeight = image.height * scale;

            const offsetX = (width - drawWidth) / 2;
            const offsetY = (height - drawHeight) / 2;

            imageContext.clearRect(0, 0, width, height);

            imageContext.drawImage(
                image,
                offsetX,
                offsetY,
                drawWidth,
                drawHeight
            );

            const portrait = imageContext.getImageData(
                0,
                0,
                width,
                height
            );

            const pixels = portrait.data;

            const cellSize = 7;
            const columns = Math.floor(width / cellSize);
            const rows = Math.floor(height / cellSize);

            context.textAlign = "center";
            context.textBaseline = "middle";
            context.font = "7px monospace";

            const drawFrame = (timestamp: number) => {
                if (cancelled) return;

                if (!startTime) startTime = timestamp;

                const elapsed = timestamp - startTime;
                const progress = Math.min(elapsed / duration, 1);

                context.clearRect(0, 0, width, height);

                const gradient = context.createLinearGradient(
                    0, 0, width, height
                );

                gradient.addColorStop(0, "#061426");
                gradient.addColorStop(0.5, "#0B2340");
                gradient.addColorStop(1, "#030B18");

                context.fillStyle = gradient;
                context.fillRect(0, 0, width, height);

                // Binary image reveal
                for (let row = 0; row < rows; row++) {
                    for (let col = 0; col < columns; col++) {
                        const x = col * cellSize;
                        const y = row * cellSize;

                        const pixelIndex = (y * width + x) * 4;

                        const r = pixels[pixelIndex];
                        const g = pixels[pixelIndex + 1];
                        const b = pixels[pixelIndex + 2];
                        const alpha = pixels[pixelIndex + 3];

                        if (alpha < 20) continue;

                        const brightness = (r + g + b) / 3;

                        const noise =
                            Math.abs(
                                Math.sin(
                                    col * 12.9898 +
                                    row * 78.233
                                ) * 43758.5453
                            ) % 1;

                        const revealPosition =
                            (row / rows) * 0.65 + noise * 0.35;

                        if (revealPosition > progress) continue;

                        const character =
                            brightness > 125 ? "1" : "0";

                        const opacity = 0.45 + brightness / 510;

                        context.fillStyle =
                            brightness > 125
                                ? `rgba(92, 218, 255, ${opacity})`
                                : `rgba(35, 145, 220, ${opacity})`;

                        context.fillText(character, x, y);
                    }
                }

                // Original portrait gradually appears
                if (progress > 0.72) {
                    const imageOpacity = Math.min(
                        (progress - 0.72) / 0.28,
                        1
                    );

                    context.save();
                    context.globalAlpha = imageOpacity;

                    context.drawImage(
                        imageCanvas,
                        0,
                        0,
                        width,
                        height
                    );

                    context.restore();
                }

                // Loading percentage
                context.save();
                context.fillStyle = "rgba(255,255,255,0.85)";
                context.font = "11px monospace";
                context.textAlign = "center";

                context.fillText(
                    `INITIALIZING... ${Math.round(progress * 100)}%`,
                    width / 2,
                    height - 14
                );

                context.restore();

                if (progress < 1) {
                    animationFrame =
                        requestAnimationFrame(drawFrame);
                } else {
                    timeoutId = window.setTimeout(() => {
                        if (!cancelled) {
                            setExiting(true);

                            timeoutId = window.setTimeout(() => {
                                if (!cancelled) {
                                    setFinished(true);
                                }
                            }, 650);
                        }
                    }, 500);
                }
            };

            animationFrame = requestAnimationFrame(drawFrame);
        };

        image.onerror = () => {
            if (!cancelled) {
                setFinished(true);
            }
        };

        return () => {
            cancelled = true;

            cancelAnimationFrame(animationFrame);

            if (timeoutId !== undefined) {
                window.clearTimeout(timeoutId);
            }

            image.onload = null;
            image.onerror = null;
        };
    }, []);

    // HOME PAGE STACKING ANIMATION
    if (finished) {
        return (
            <div className="portfolio-home-reveal">
                {children}

                <style>{`
                    .portfolio-home-reveal {
                        position: relative;
                        width: 100%;
                        min-height: 100vh;
                        perspective: 1400px;
                        transform-style: preserve-3d;
                        animation: homeBaseReveal 0.5s ease both;
                    }

                    /* Header animation */
                    .portfolio-home-reveal header {
                        opacity: 0;
                        transform: translateY(-35px) scale(0.98);
                        animation: headerStackReveal 0.8s
                            cubic-bezier(0.16, 1, 0.3, 1) 0.05s forwards;
                    }

                    /* Main sections */
                    .portfolio-home-reveal main > section,
                    .portfolio-home-reveal main section,
                    .portfolio-home-reveal > section {
                        opacity: 0;
                        transform:
                            translateY(70px)
                            rotateX(-10deg)
                            scale(0.96);
                        transform-origin: top center;
                        backface-visibility: hidden;
                        animation: stackingBlockReveal 0.9s
                            cubic-bezier(0.16, 1, 0.3, 1) forwards;
                        will-change: transform, opacity;
                    }

                    /* Sequential stacking delays */
                    .portfolio-home-reveal main > section:nth-of-type(1),
                    .portfolio-home-reveal main > section:nth-of-type(1) section {
                        animation-delay: 0.12s;
                    }

                    .portfolio-home-reveal main > section:nth-of-type(2) {
                        animation-delay: 0.24s;
                    }

                    .portfolio-home-reveal main > section:nth-of-type(3) {
                        animation-delay: 0.36s;
                    }

                    .portfolio-home-reveal main > section:nth-of-type(4) {
                        animation-delay: 0.48s;
                    }

                    .portfolio-home-reveal main > section:nth-of-type(5) {
                        animation-delay: 0.60s;
                    }

                    .portfolio-home-reveal main > section:nth-of-type(6) {
                        animation-delay: 0.72s;
                    }

                    .portfolio-home-reveal main > section:nth-of-type(7) {
                        animation-delay: 0.84s;
                    }

                    .portfolio-home-reveal main > section:nth-of-type(8) {
                        animation-delay: 0.96s;
                    }

                    .portfolio-home-reveal main > section:nth-of-type(9) {
                        animation-delay: 1.08s;
                    }

                    /* Footer */
                    .portfolio-home-reveal footer {
                        opacity: 0;
                        transform: translateY(55px) rotateX(-7deg);
                        transform-origin: top center;
                        animation: stackingBlockReveal 0.9s
                            cubic-bezier(0.16, 1, 0.3, 1) 1.2s forwards;
                    }

                    /* Main page appearance */
                    @keyframes homeBaseReveal {
                        from {
                            opacity: 0;
                        }
                        to {
                            opacity: 1;
                        }
                    }

                    /* Header */
                    @keyframes headerStackReveal {
                        0% {
                            opacity: 0;
                            transform: translateY(-35px) scale(0.98);
                            filter: blur(5px);
                        }
                        100% {
                            opacity: 1;
                            transform: translateY(0) scale(1);
                            filter: blur(0);
                        }
                    }

                    /* 3D stacking blocks */
                    @keyframes stackingBlockReveal {
                        0% {
                            opacity: 0;
                            transform:
                                translateY(70px)
                                rotateX(-10deg)
                                scale(0.96);
                            filter: blur(6px);
                        }

                        60% {
                            opacity: 1;
                            filter: blur(0);
                        }

                        100% {
                            opacity: 1;
                            transform:
                                translateY(0)
                                rotateX(0)
                                scale(1);
                            filter: blur(0);
                        }
                    }

                    /* Footer / reduced motion accessibility */
                    @media (prefers-reduced-motion: reduce) {
                        .portfolio-home-reveal header,
                        .portfolio-home-reveal main > section,
                        .portfolio-home-reveal main section,
                        .portfolio-home-reveal > section,
                        .portfolio-home-reveal footer {
                            animation: none !important;
                            opacity: 1 !important;
                            transform: none !important;
                            filter: none !important;
                        }
                    }

                    @media (max-width: 768px) {
                        .portfolio-home-reveal {
                            perspective: none;
                        }

                        .portfolio-home-reveal main > section,
                        .portfolio-home-reveal main section,
                        .portfolio-home-reveal > section {
                            transform:
                                translateY(35px)
                                scale(0.98);
                        }

                        @keyframes stackingBlockReveal {
                            0% {
                                opacity: 0;
                                transform:
                                    translateY(35px)
                                    scale(0.98);
                                filter: blur(3px);
                            }

                            100% {
                                opacity: 1;
                                transform:
                                    translateY(0)
                                    scale(1);
                                filter: blur(0);
                            }
                        }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div className={`portfolio-intro ${exiting ? "intro-exit" : ""}`}>

            {/* Background effects */}
            <div className="intro-grid" />
            <div className="intro-glow intro-glow-one" />
            <div className="intro-glow intro-glow-two" />

            <div className="intro-content">

                {/* Top status */}
                <div className="intro-top">
                    <div className="intro-status">
                        <span className="intro-status-dot" />
                        <span>SYSTEM ONLINE</span>
                    </div>

                    <span className="intro-version">
                        PERSONAL PORTFOLIO 
                    </span>
                </div>

                {/* Portrait frame */}
                <div className="intro-image-wrapper">
                    <div className="intro-image-border">
                        <canvas
                            ref={canvasRef}
                            className="intro-canvas"
                        />
                    </div>

                    <div className="intro-corner intro-corner-tl" />
                    <div className="intro-corner intro-corner-tr" />
                    <div className="intro-corner intro-corner-bl" />
                    <div className="intro-corner intro-corner-br" />

                    <div className="intro-image-tag">
                        <span className="intro-tag-dot" />
                        PROFILE IDENTIFIED
                    </div>
                </div>

                {/* Personal information */}
                <div className="intro-information">
                    <p className="intro-welcome">
                        WELCOME TO MY DIGITAL SPACE
                    </p>

                    <h1 className="intro-title">
                        THANGARAJA
                        <span>MANOHASAN</span>
                    </h1>

                    <p className="intro-subtitle">
                        SOFTWARE DEVELOPER
                        <span className="intro-separator">/</span>
                        IT PROFESSIONAL
                    </p>

                    <div className="intro-divider">
                        <span />
                    </div>

                    <p className="intro-footer">
                        BUILDING DIGITAL EXPERIENCES
                    </p>
                </div>

                {/* Bottom status */}
                <div className="intro-bottom">
                    <span>INITIALIZING PORTFOLIO</span>

                    <span className="intro-bottom-right">
                        PLEASE WAIT...
                    </span>
                </div>

            </div>

            <style>{`
                .portfolio-intro {
                    position: fixed;
                    inset: 0;
                    z-index: 99999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                    background:
                        radial-gradient(
                            ellipse at 50% 35%,
                            #102947 0%,
                            #071426 45%,
                            #020711 100%
                        );
                    color: #ffffff;
                    animation: introAppear 0.7s ease both;
                }

                .intro-grid {
                    position: absolute;
                    inset: 0;
                    opacity: 0.13;
                    background-image:
                        linear-gradient(
                            rgba(75, 180, 255, 0.12) 1px,
                            transparent 1px
                        ),
                        linear-gradient(
                            90deg,
                            rgba(75, 180, 255, 0.12) 1px,
                            transparent 1px
                        );
                    background-size: 45px 45px;
                    mask-image: linear-gradient(
                        to bottom,
                        transparent,
                        black 30%,
                        black 70%,
                        transparent
                    );
                }

                .intro-glow {
                    position: absolute;
                    width: 350px;
                    height: 350px;
                    border-radius: 50%;
                    filter: blur(110px);
                    pointer-events: none;
                }

                .intro-glow-one {
                    top: 5%;
                    left: -180px;
                    background: rgba(0, 145, 255, 0.16);
                }

                .intro-glow-two {
                    right: -180px;
                    bottom: 0;
                    background: rgba(0, 210, 255, 0.12);
                }

                .intro-content {
                    position: relative;
                    z-index: 2;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    width: 100%;
                    max-height: 100%;
                    padding: 24px 20px;
                    overflow-y: auto;
                    text-align: center;
                }

                .intro-top {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    width: min(520px, 90vw);
                    margin-bottom: 18px;
                    color: #8ba9c5;
                    font-family: monospace;
                    font-size: 10px;
                    letter-spacing: 2px;
                }

                .intro-status {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    color: #72d9ff;
                }

                .intro-status-dot,
                .intro-tag-dot {
                    width: 7px;
                    height: 7px;
                    flex-shrink: 0;
                    border-radius: 50%;
                    background: #35d4ff;
                    box-shadow: 0 0 12px #35d4ff;
                    animation: introPulse 1.5s infinite;
                }

                .intro-version {
                    color: #637f9d;
                }

                .intro-image-wrapper {
                    position: relative;
                    width: min(390px, 78vw);
                    padding: 5px;
                    border: 1px solid rgba(91, 191, 255, 0.35);
                    background: rgba(14, 40, 67, 0.45);
                    box-shadow:
                        0 0 35px rgba(0, 150, 255, 0.12),
                        0 25px 80px rgba(0, 0, 0, 0.45);
                    animation: introImageEnter 1s ease both;
                }

                .intro-image-border {
                    position: relative;
                    overflow: hidden;
                    background: #071426;
                    line-height: 0;
                }

                .intro-canvas {
                    display: block;
                    width: 100%;
                    height: auto;
                    aspect-ratio: 460 / 560;
                    object-fit: contain;
                }

                .intro-image-border::after {
                    position: absolute;
                    inset: 0;
                    content: "";
                    pointer-events: none;
                    background: linear-gradient(
                        to bottom,
                        transparent 65%,
                        rgba(2, 10, 22, 0.35)
                    );
                }

                .intro-image-tag {
                    position: absolute;
                    right: 14px;
                    bottom: 14px;
                    z-index: 2;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 8px 11px;
                    border: 1px solid rgba(255, 255, 255, 0.15);
                    background: rgba(3, 14, 28, 0.78);
                    backdrop-filter: blur(10px);
                    color: #d4e9fa;
                    font-family: monospace;
                    font-size: 8px;
                    letter-spacing: 1.5px;
                }

                .intro-tag-dot {
                    width: 5px;
                    height: 5px;
                }

                .intro-corner {
                    position: absolute;
                    z-index: 3;
                    width: 19px;
                    height: 19px;
                    border-color: #54d5ff;
                    border-style: solid;
                }

                .intro-corner-tl {
                    top: -3px;
                    left: -3px;
                    border-width: 2px 0 0 2px;
                }

                .intro-corner-tr {
                    top: -3px;
                    right: -3px;
                    border-width: 2px 2px 0 0;
                }

                .intro-corner-bl {
                    bottom: -3px;
                    left: -3px;
                    border-width: 0 0 2px 2px;
                }

                .intro-corner-br {
                    right: -3px;
                    bottom: -3px;
                    border-width: 0 2px 2px 0;
                }

                .intro-information {
                    margin-top: 25px;
                    animation: introTextEnter 1s 0.2s ease both;
                }

                .intro-welcome {
                    margin-bottom: 9px;
                    color: #63c9f5;
                    font-family: monospace;
                    font-size: 9px;
                    letter-spacing: 3px;
                }

                .intro-title {
                    display: flex;
                    flex-direction: column;
                    gap: 1px;
                    margin: 0;
                    color: #f5f9ff;
                    font-size: clamp(23px, 4.5vw, 34px);
                    font-weight: 800;
                    line-height: 1.15;
                    letter-spacing: clamp(2px, 0.6vw, 5px);
                }

                .intro-title span {
                    color: #79d9ff;
                }

                .intro-subtitle {
                    margin-top: 13px;
                    color: #a4bad1;
                    font-size: 10px;
                    font-weight: 500;
                    letter-spacing: 2.5px;
                }

                .intro-separator {
                    padding: 0 9px;
                    color: #38c9ff;
                }

                .intro-divider {
                    width: 190px;
                    height: 3px;
                    margin: 24px auto 0;
                    overflow: hidden;
                    border-radius: 10px;
                    background: rgba(112, 166, 208, 0.2);
                }

                .intro-divider span {
                    display: block;
                    width: 40%;
                    height: 100%;
                    border-radius: inherit;
                    background: #43cfff;
                    box-shadow: 0 0 14px #43cfff;
                    animation: introLoading 1.4s ease-in-out infinite;
                }

                .intro-footer {
                    margin-top: 14px;
                    color: #718da9;
                    font-family: monospace;
                    font-size: 9px;
                    letter-spacing: 3px;
                }

                .intro-bottom {
                    display: flex;
                    justify-content: space-between;
                    width: min(520px, 90vw);
                    margin-top: 25px;
                    color: #54718f;
                    font-family: monospace;
                    font-size: 8px;
                    letter-spacing: 1.5px;
                }

                .intro-bottom-right {
                    color: #63b9dc;
                }

                .intro-exit {
                    animation: introExit 0.65s ease forwards;
                    pointer-events: none;
                }

                @keyframes introAppear {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes introImageEnter {
                    from {
                        opacity: 0;
                        transform: translateY(22px) scale(0.97);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes introTextEnter {
                    from {
                        opacity: 0;
                        transform: translateY(18px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes introLoading {
                    0% { transform: translateX(-110%); }
                    100% { transform: translateX(270%); }
                }

                @keyframes introPulse {
                    50% { opacity: 0.35; }
                }

                @keyframes introExit {
                    to {
                        opacity: 0;
                        visibility: hidden;
                        transform: scale(1.025);
                    }
                }

                @media (max-height: 760px) {
                    .intro-content {
                        padding-top: 12px;
                        padding-bottom: 12px;
                    }

                    .intro-top {
                        margin-bottom: 10px;
                    }

                    .intro-image-wrapper {
                        width: min(300px, 65vw);
                    }

                    .intro-information {
                        margin-top: 15px;
                    }

                    .intro-divider {
                        margin-top: 15px;
                    }

                    .intro-bottom {
                        margin-top: 15px;
                    }
                }

                @media (max-width: 480px) {
                    .intro-top,
                    .intro-bottom {
                        width: 92vw;
                    }

                    .intro-top {
                        font-size: 8px;
                        letter-spacing: 1.3px;
                    }

                    .intro-image-wrapper {
                        width: min(340px, 84vw);
                    }

                    .intro-title {
                        font-size: clamp(21px, 6vw, 28px);
                        letter-spacing: 2px;
                    }

                    .intro-subtitle {
                        font-size: 8px;
                        letter-spacing: 1.5px;
                    }

                    .intro-footer {
                        font-size: 8px;
                        letter-spacing: 2px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .portfolio-intro *,
                    .portfolio-intro *::before,
                    .portfolio-intro *::after {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        scroll-behavior: auto !important;
                    }
                }
            `}</style>
        </div>
    );
}
