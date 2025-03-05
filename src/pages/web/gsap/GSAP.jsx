import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const GSAP = () => {
  useEffect(() => {
    console.log('GSAP animation is initializing'); // Debugging step

    // GSAP animation for the box
    gsap.to('.box', { x: 360, duration: 1 });

    // Scroll-triggered animation for the h1 inside .moveup
    gsap.from('.moveup h1', {
      opacity: 0, // Start from hidden
      y: 50, // Moves the element up slightly
      duration: 1,
      scrollTrigger: {
        trigger: '.moveup', // Element that triggers the animation
        start: 'top center', // Start the animation when the section's top reaches the center of the viewport
        toggleActions: 'play none none none', // Play the animation when triggered
        markers: true, // Visualize the trigger points
      },
    });
  }, []);

  return (
    <main className="flex flex-col gap-[6rem] mx-auto p-[1rem_5rem_5rem_5rem] overflow-hidden relative shadow-[0_0_240px_#FF530010] bg-transparent w-full max-mlg:py-8 max-mlg:px-4 max-mlg:gap-4">
      <div className="block bg-black w-7 h-7 box"></div>

      <div className="h-screen w-full bg-green-300">
        <h1 className="text-3xl text-black">Green Div</h1>
      </div>
      <div className="h-screen w-full bg-yellow-300">
        <h1 className="text-3xl text-black">Yellow Div</h1>
      </div>
      <div className="h-screen w-full bg-purple-300 moveup">
        <h1 className="text-3xl text-black">Purple Div</h1>
      </div>
      <div className="h-screen w-full bg-red-300">
        <h1 className="text-3xl text-black">Red Div</h1>
      </div>
    </main>
  );
};

export default GSAP;
