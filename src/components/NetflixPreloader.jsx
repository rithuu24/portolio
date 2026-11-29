import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const NetflixPreloader = ({ onComplete }) => {
  const preloaderRef = useRef(null);
  const letterRef = useRef(null);
  const ribbonLeftRef = useRef(null);
  const ribbonCenterRef = useRef(null);
  const ribbonRightRef = useRef(null);
  const nameRef = useRef(null);

  useEffect(() => {
    let audioCtx = null;

    const playTaDum = () => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        audioCtx = new AudioCtx();

        const playTone = (freq, type, duration, delay, gainValue) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();

          osc.type = type;
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);

          gain.gain.setValueAtTime(gainValue, audioCtx.currentTime + delay);
          gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + delay + duration);

          osc.connect(gain);
          gain.connect(audioCtx.destination);

          osc.start(audioCtx.currentTime + delay);
          osc.stop(audioCtx.currentTime + delay + duration);
        };

        playTone(80, 'sine', 0.8, 0, 0.8);
        playTone(120, 'triangle', 0.6, 0, 0.5);

        playTone(95, 'sine', 1.2, 0.12, 1.0);
        playTone(180, 'triangle', 1.0, 0.12, 0.6);
        playTone(320, 'sawtooth', 0.4, 0.12, 0.2);
      } catch {
        // Audio playback blocked by browser autoplay policy
      }
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        }
      });

      playTaDum();

      tl.set(preloaderRef.current, { autoAlpha: 1 })
        .set([ribbonLeftRef.current, ribbonCenterRef.current, ribbonRightRef.current], {
          scaleY: 0,
          transformOrigin: 'bottom center'
        })
        .set(nameRef.current, { opacity: 0, y: 20 })
        .to([ribbonLeftRef.current, ribbonRightRef.current], {
          scaleY: 1,
          duration: 0.35,
          ease: 'power4.out',
          stagger: 0.05
        })
        .to(
          ribbonCenterRef.current,
          {
            scaleY: 1,
            duration: 0.4,
            ease: 'power3.inOut'
          },
          '-=0.2'
        )
        .to(letterRef.current, {
          scale: 1.15,
          duration: 0.8,
          ease: 'power1.inOut'
        })
        .to(
          nameRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power2.out'
          },
          '-=0.5'
        )
        .to(
          letterRef.current,
          {
            scale: 45,
            opacity: 0,
            filter: 'blur(20px)',
            duration: 0.7,
            ease: 'expo.in'
          },
          '+=0.3'
        )
        .to(
          nameRef.current,
          {
            opacity: 0,
            duration: 0.2
          },
          '-=0.7'
        )
        .to(
          preloaderRef.current,
          {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.inOut'
          },
          '-=0.3'
        );
    }, preloaderRef);

    return () => {
      ctx.revert();
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
      }
    };
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] bg-[#141414] flex flex-col items-center justify-center select-none overflow-hidden"
    >
      <div className="relative flex flex-col items-center justify-center">
        <div ref={letterRef} className="relative w-24 h-36 md:w-32 md:h-48">
          <svg
            viewBox="0 0 100 150"
            className="w-full h-full drop-shadow-[0_0_25px_rgba(229,9,20,0.6)]"
          >
            <rect ref={ribbonLeftRef} x="10" y="10" width="24" height="130" fill="#B81D24" />
            <rect ref={ribbonRightRef} x="66" y="10" width="24" height="130" fill="#B81D24" />
            <path
              ref={ribbonCenterRef}
              d="M 10 10 L 34 10 L 90 140 L 66 140 Z"
              fill="#E50914"
            />
          </svg>
          <div className="absolute -bottom-2 left-0 right-0 h-4 bg-[#141414] rounded-t-[50%]" />
        </div>

        <div ref={nameRef} className="mt-8 text-center">
          <h1
            className="text-2xl md:text-3xl font-black tracking-[0.25em] text-[#E50914] uppercase drop-shadow-md"
            style={{ fontFamily: "'Bebas Neue', 'Helvetica Neue', 'Arial', sans-serif" }}
          >
            HARITHA S.
          </h1>
          <p className="text-xs tracking-[0.4em] text-gray-400 uppercase mt-1">
            AI &amp; ML Portfolio
          </p>
        </div>
      </div>
    </div>
  );
};

export default NetflixPreloader;
