import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroScroll = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const textRef = useRef([]);
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const frameCount = 240;
  
  const getFramePath = (index) => {
    const frameNum = String(index).padStart(3, '0');
    return `/images/heroSection/ezgif-frame-${frameNum}.png`;
  };

  useEffect(() => {
    const context = canvasRef.current.getContext('2d');
    const imgArray = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = getFramePath(i);
        img.onload = () => {
            loadedCount++;
            if (loadedCount === frameCount) {
                setIsLoading(false);
                render(0);
            }
        };
        imgArray.push(img);
    }
    setImages(imgArray);

    const render = (progress) => {
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(progress * (frameCount - 1))
        );
        const img = imgArray[frameIndex];
        if (img && context) {
            const canvas = canvasRef.current;
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);
            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;
            
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(
                img, 
                0, 0, img.width, img.height,
                centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
            );
        }
    };

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=400%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => render(self.progress)
        }
    });

    const handleResize = () => {
        if (canvasRef.current) {
            canvasRef.current.width = window.innerWidth;
            canvasRef.current.height = window.innerHeight;
            if (!isLoading) render(ScrollTrigger.getById("heroTrigger")?.progress || 0);
        }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();

    const segments = [
        { start: 0.1, end: 0.25 },
        { start: 0.35, end: 0.5 },
        { start: 0.6, end: 0.75 },
    ];

    segments.forEach((seg, i) => {
        tl.fromTo(textRef.current[i], 
            { opacity: 0, y: 30 },
            { 
                opacity: 1, 
                y: 0, 
                duration: 1,
                ease: "power2.out"
            }, 
            seg.start * 4
        ).to(textRef.current[i], 
            { 
                opacity: 0, 
                y: -30, 
                duration: 1,
                ease: "power2.in"
            }, 
            seg.end * 4
        );
    });

    tl.fromTo(canvasRef.current, 
        { scale: 1 }, 
        { scale: 1.15, ease: "none" }, 
        0
    );

    return () => {
        window.removeEventListener('resize', handleResize);
        ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-black overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center z-50 bg-black">
          <div className="text-white uppercase tracking-[0.5em] text-xs animate-pulse font-light text-center">Loading Experience...</div>
        </div>
      )}
      
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover"
      />

      {/* Narrative Overlays - Optimized for all screens */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center p-6 md:p-12">
        
        {/* Segment 1: Top Left / Center on Mobile */}
        <div 
          ref={el => textRef.current[0] = el}
          className="absolute top-16 left-6 md:top-24 md:left-24 max-w-[280px] md:max-w-xl opacity-0 transition-all duration-300"
        >
          <span className="text-luxury-gold uppercase tracking-[0.3em] text-[10px] md:text-xs font-bold block mb-2 md:mb-4">The Innovation</span>
          <h2 className="text-3xl md:text-6xl font-light tracking-tight text-white mb-2 leading-none uppercase">Precision <br /> In Motion</h2>
          <p className="text-white/40 text-xs md:text-base font-light tracking-widest max-w-[200px] md:max-w-xs">Mechanical perfection in every beat.</p>
        </div>

        {/* Segment 2: Bottom Right / Center on Mobile */}
        <div 
          ref={el => textRef.current[1] = el}
          className="absolute bottom-16 right-6 md:bottom-24 md:right-24 text-right max-w-[280px] md:max-w-xl opacity-0 transition-all duration-300"
        >
          <span className="text-luxury-gold uppercase tracking-[0.3em] text-[10px] md:text-xs font-bold block mb-2 md:mb-4">The Artistry</span>
          <h2 className="text-3xl md:text-6xl font-light tracking-tight text-white mb-2 leading-none uppercase">Engineered <br /> Craftsmanship</h2>
          <p className="text-white/40 text-xs md:text-base font-light tracking-widest ml-auto max-w-[200px] md:max-w-xs">Swiss movement meets Italian design.</p>
        </div>

        {/* Segment 3: Center Reveal on Small screens / Top Right on Desktop */}
        <div 
          ref={el => textRef.current[2] = el}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:translate-x-0 md:translate-y-0 md:top-24 md:right-24 text-center md:text-right max-w-[280px] md:max-w-xl opacity-0 transition-all duration-300"
        >
          <span className="text-luxury-gold uppercase tracking-[0.3em] text-[10px] md:text-xs font-bold block mb-2 md:mb-4">The Legacy</span>
          <h2 className="text-3xl md:text-6xl font-light tracking-tight text-white mb-2 leading-none uppercase">Timeless <br /> Design</h2>
          <p className="text-white/40 text-xs md:text-base font-light tracking-widest mx-auto md:ml-auto md:mr-0 max-w-[200px] md:max-w-xs">An icon of luxury for generations.</p>
        </div>

      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-4">
        <span className="text-[9px] uppercase tracking-[0.5em] text-white/20">Scroll to Explore</span>
        <div className="w-px h-8 bg-linear-to-b from-white/20 to-transparent"></div>
      </div>
    </div>
  );
};

export default HeroScroll;
