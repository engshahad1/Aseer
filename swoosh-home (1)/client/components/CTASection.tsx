import { useEffect, useRef, useState } from 'react';

export default function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <section ref={ref} className="py-32 px-4 sm:px-8 lg:px-16 bg-gradient-to-b from-aseer-purple/30 to-aseer-purple/30">
      <div className="max-w-[1440px] mx-auto text-center">
        <h2
          className={`text-5xl sm:text-6xl lg:text-8xl font-ibm font-bold text-white mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Ready to get started?
        </h2>
        <button
          className={`px-16 py-5 rounded-full bg-gradient-to-b from-white to-aseer-light-purple text-aseer-dark font-ibm font-bold text-4xl hover:scale-110 hover:shadow-2xl transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Get started
        </button>
      </div>
    </section>
  );
}
