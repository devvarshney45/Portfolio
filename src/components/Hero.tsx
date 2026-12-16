import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const FRAME_COUNT = 96;

const getFrameSrc = (index: number) => {
  const padded = String(index + 1).padStart(3, "0");
  return `/frames/ezgif-frame-${padded}.jpg`;
};

export const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const matrixRef = useRef<HTMLCanvasElement | null>(null);
  const revealRef = useRef<HTMLCanvasElement | null>(null);
  const [scrolledOut, setScrolledOut] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const leftWord = "FULLSTACK";
  const rightWord = "AI-DEVELOPER";
  const maxLen = Math.max(leftWord.length, rightWord.length);

  // Crimson-Red Matrix Digital Rain Overlay for Hero
  // Interactive Mouse-Brush Reveal Portal (/hero-reveal.jpg)
  useEffect(() => {
    const canvas = revealRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    const img = new Image();
    img.src = "/hero-reveal.jpg";

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      maskCanvas.width = window.innerWidth;
      maskCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let lastX = -1;
    let lastY = -1;

    const onMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      // Keep center portrait area untouched
      if (x > window.innerWidth * 0.34 && x < window.innerWidth * 0.66) {
        lastX = -1;
        lastY = -1;
        return;
      }
      maskCtx.globalCompositeOperation = "source-over";
      maskCtx.fillStyle = "rgba(255, 255, 255, 0.9)";
      maskCtx.beginPath();
      maskCtx.arc(x, y, 65, 0, Math.PI * 2);
      maskCtx.fill();

      if (lastX >= 0 && lastY >= 0) {
        maskCtx.lineWidth = 130;
        maskCtx.lineCap = "round";
        maskCtx.strokeStyle = "rgba(255, 255, 255, 0.9)";
        maskCtx.beginPath();
        maskCtx.moveTo(lastX, lastY);
        maskCtx.lineTo(x, y);
        maskCtx.stroke();
      }
      lastX = x;
      lastY = y;
    };

    window.addEventListener("mousemove", onMouseMove);

    let animId = 0;
    const render = () => {
      // Gently fade out old brush strokes & keep center portrait clear
      maskCtx.globalCompositeOperation = "destination-out";
      maskCtx.fillStyle = "rgba(0, 0, 0, 0.035)";
      maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
      maskCtx.clearRect(
        maskCanvas.width * 0.34,
        0,
        maskCanvas.width * 0.32,
        maskCanvas.height
      );

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (img.complete && img.naturalWidth > 0) {
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(maskCanvas, 0, 0);
        ctx.globalCompositeOperation = "source-in";

        const scale = Math.max(
          canvas.width / img.naturalWidth,
          canvas.height / img.naturalHeight
        );
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const dx = (canvas.width - dw) / 2;
        const dy = (canvas.height - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const canvas = matrixRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let animId = 0;
    const chars =
      "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ0123456789ABCDEF";
    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () =>
        Math.floor(Math.random() * (canvas.height / fontSize))
      );
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";

      ctx.font = `${fontSize}px "Red Hat Mono", monospace`;
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const isBright = Math.random() > 0.88;
        ctx.fillStyle = isBright
          ? "rgba(248, 113, 113, 0.95)"
          : "rgba(239, 68, 68, 0.55)";
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Interactive Mouse-Brush Reveal Portal (/hero-reveal.jpg)
  useEffect(() => {
    const canvas = revealRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    const img = new Image();
    img.src = "/hero-reveal.jpg";

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      maskCanvas.width = window.innerWidth;
      maskCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let lastX = -1;
    let lastY = -1;

    const onMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      // Keep center portrait area untouched
      if (x > window.innerWidth * 0.34 && x < window.innerWidth * 0.66) {
        lastX = -1;
        lastY = -1;
        return;
      }
      maskCtx.globalCompositeOperation = "source-over";
      maskCtx.fillStyle = "rgba(255, 255, 255, 0.9)";
      maskCtx.beginPath();
      maskCtx.arc(x, y, 65, 0, Math.PI * 2);
      maskCtx.fill();

      if (lastX >= 0 && lastY >= 0) {
        maskCtx.lineWidth = 130;
        maskCtx.lineCap = "round";
        maskCtx.strokeStyle = "rgba(255, 255, 255, 0.9)";
        maskCtx.beginPath();
        maskCtx.moveTo(lastX, lastY);
        maskCtx.lineTo(x, y);
        maskCtx.stroke();
      }
      lastX = x;
      lastY = y;
    };

    window.addEventListener("mousemove", onMouseMove);

    let animId = 0;
    const render = () => {
      // Gently fade out old brush strokes & keep center portrait clear
      maskCtx.globalCompositeOperation = "destination-out";
      maskCtx.fillStyle = "rgba(0, 0, 0, 0.035)";
      maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
      maskCtx.clearRect(
        maskCanvas.width * 0.34,
        0,
        maskCanvas.width * 0.32,
        maskCanvas.height
      );

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (img.complete && img.naturalWidth > 0) {
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(maskCanvas, 0, 0);
        ctx.globalCompositeOperation = "source-in";

        const scale = Math.max(
          canvas.width / img.naturalWidth,
          canvas.height / img.naturalHeight
        );
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const dx = (canvas.width - dw) / 2;
        const dy = (canvas.height - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      const interval = setInterval(() => {
        setCharCount((prev) => {
          if (prev >= maxLen) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 65);
      return () => clearInterval(interval);
    }, 350);

    const onScrollHide = () => {
      setScrolledOut(window.scrollY > 120);
    };
    window.addEventListener("scroll", onScrollHide, { passive: true });
    return () => {
      clearTimeout(startTimer);
      window.removeEventListener("scroll", onScrollHide);
    };
  }, [maxLen]);

  // Crimson-Red Matrix Digital Rain Overlay for Hero
  // Interactive Mouse-Brush Reveal Portal (/hero-reveal.jpg)
  useEffect(() => {
    const canvas = revealRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    const img = new Image();
    img.src = "/hero-reveal.jpg";

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      maskCanvas.width = window.innerWidth;
      maskCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let lastX = -1;
    let lastY = -1;

    const onMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      // Keep center portrait area untouched
      if (x > window.innerWidth * 0.34 && x < window.innerWidth * 0.66) {
        lastX = -1;
        lastY = -1;
        return;
      }
      maskCtx.globalCompositeOperation = "source-over";
      maskCtx.fillStyle = "rgba(255, 255, 255, 0.9)";
      maskCtx.beginPath();
      maskCtx.arc(x, y, 65, 0, Math.PI * 2);
      maskCtx.fill();

      if (lastX >= 0 && lastY >= 0) {
        maskCtx.lineWidth = 130;
        maskCtx.lineCap = "round";
        maskCtx.strokeStyle = "rgba(255, 255, 255, 0.9)";
        maskCtx.beginPath();
        maskCtx.moveTo(lastX, lastY);
        maskCtx.lineTo(x, y);
        maskCtx.stroke();
      }
      lastX = x;
      lastY = y;
    };

    window.addEventListener("mousemove", onMouseMove);

    let animId = 0;
    const render = () => {
      // Gently fade out old brush strokes & keep center portrait clear
      maskCtx.globalCompositeOperation = "destination-out";
      maskCtx.fillStyle = "rgba(0, 0, 0, 0.035)";
      maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
      maskCtx.clearRect(
        maskCanvas.width * 0.34,
        0,
        maskCanvas.width * 0.32,
        maskCanvas.height
      );

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (img.complete && img.naturalWidth > 0) {
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(maskCanvas, 0, 0);
        ctx.globalCompositeOperation = "source-in";

        const scale = Math.max(
          canvas.width / img.naturalWidth,
          canvas.height / img.naturalHeight
        );
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const dx = (canvas.width - dw) / 2;
        const dy = (canvas.height - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const canvas = matrixRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let animId = 0;
    const chars =
      "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ0123456789ABCDEF";
    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () =>
        Math.floor(Math.random() * (canvas.height / fontSize))
      );
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";

      ctx.font = `${fontSize}px "Red Hat Mono", monospace`;
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const isBright = Math.random() > 0.88;
        ctx.fillStyle = isBright
          ? "rgba(248, 113, 113, 0.95)"
          : "rgba(239, 68, 68, 0.55)";
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Interactive Mouse-Brush Reveal Portal (/hero-reveal.jpg)
  useEffect(() => {
    const canvas = revealRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    const img = new Image();
    img.src = "/hero-reveal.jpg";

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      maskCanvas.width = window.innerWidth;
      maskCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let lastX = -1;
    let lastY = -1;

    const onMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      // Keep center portrait area untouched
      if (x > window.innerWidth * 0.34 && x < window.innerWidth * 0.66) {
        lastX = -1;
        lastY = -1;
        return;
      }
      maskCtx.globalCompositeOperation = "source-over";
      maskCtx.fillStyle = "rgba(255, 255, 255, 0.9)";
      maskCtx.beginPath();
      maskCtx.arc(x, y, 65, 0, Math.PI * 2);
      maskCtx.fill();

      if (lastX >= 0 && lastY >= 0) {
        maskCtx.lineWidth = 130;
        maskCtx.lineCap = "round";
        maskCtx.strokeStyle = "rgba(255, 255, 255, 0.9)";
        maskCtx.beginPath();
        maskCtx.moveTo(lastX, lastY);
        maskCtx.lineTo(x, y);
        maskCtx.stroke();
      }
      lastX = x;
      lastY = y;
    };

    window.addEventListener("mousemove", onMouseMove);

    let animId = 0;
    const render = () => {
      // Gently fade out old brush strokes & keep center portrait clear
      maskCtx.globalCompositeOperation = "destination-out";
      maskCtx.fillStyle = "rgba(0, 0, 0, 0.035)";
      maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
      maskCtx.clearRect(
        maskCanvas.width * 0.34,
        0,
        maskCanvas.width * 0.32,
        maskCanvas.height
      );

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (img.complete && img.naturalWidth > 0) {
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(maskCanvas, 0, 0);
        ctx.globalCompositeOperation = "source-in";

        const scale = Math.max(
          canvas.width / img.naturalWidth,
          canvas.height / img.naturalHeight
        );
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const dx = (canvas.width - dw) / 2;
        const dy = (canvas.height - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const images: HTMLImageElement[] = new Array(FRAME_COUNT);
    let loadedCount = 0;
    let targetFrame = 0;
    let currentFrame = 0;
    let animId = 0;

    const drawFrame = (img: HTMLImageElement | undefined) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const isMobile = cw < ch;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = isMobile ? iw * scale * 0.82 : iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      drawFrame(images[Math.round(currentFrame)]);
    };

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFrameSrc(i);
      img.onload = () => {
        loadedCount++;
        if (i === 0 || loadedCount === 1) {
          drawFrame(img);
        }
      };
      images[i] = img;
    }

    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
      targetFrame = progress * (FRAME_COUNT - 1);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const render = () => {
      currentFrame += (targetFrame - currentFrame) * 0.14;
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(currentFrame))
      );
      drawFrame(images[frameIndex]);
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      {/* Fixed 96-frame scroll-scrubbed background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[#000000]"
      >
        <canvas ref={canvasRef} className="block h-full w-full opacity-100" />
        {/* Mobile-only subtle dim after hero for crisp text readability */}
        <div
          className={`sm:hidden absolute inset-0 bg-black/50 transition-opacity duration-500 ${
            scrolledOut ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* 00 // Pure Scroll Animation Spacer + Crimson Matrix Rain + Bottom-Left/Right Editorial Title */}
      <section
        id="hero"
        className="relative z-10 h-screen overflow-hidden flex items-end justify-between pb-0 px-2 sm:px-3"
      >
        <canvas
          ref={matrixRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-85 mix-blend-screen"
        />
        <canvas
          ref={revealRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-90"
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none origin-bottom-left scale-y-[1.8] sm:scale-y-[2.7] scale-x-[0.95] sm:scale-x-[1.08] font-display text-[6.5vw] sm:text-[5vw] font-black uppercase leading-[0.78] tracking-tighter bg-gradient-to-b from-white/95 via-red-300/75 to-transparent bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(239,68,68,0.4)] transition-all duration-1000 ${
            scrolledOut ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
          }`}
        >
          {leftWord.slice(0, charCount)}
        </span>
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none origin-bottom-right scale-y-[1.8] sm:scale-y-[2.7] scale-x-[0.85] sm:scale-x-[0.88] font-display text-[6.5vw] sm:text-[5vw] font-black uppercase leading-[0.78] tracking-tighter text-right bg-gradient-to-b from-white/95 via-red-300/75 to-transparent bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(239,68,68,0.4)] transition-all duration-1000 ${
            scrolledOut ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
          }`}
        >
          {rightWord.slice(0, charCount)}
        </span>
      </section>
    </>
  );
};
