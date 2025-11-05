import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative bg-gradient-to-b from-aseer-purple/30 to-aseer-purple/30 pt-32 pb-32 px-4 sm:px-8 lg:px-16" style={{ marginBottom: '50px', padding: '128px 64px' }}>
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className={`flex flex-col justify-center items-start mt-[100px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-[74px] font-montserrat font-extrabold text-white leading-[92.5px]">
              <br />
              <div style={{ fontSize: '60px', fontWeight: '800', lineHeight: '75px' }}>Welcome to</div>
              <div style={{ fontSize: '66px', fontWeight: '800', lineHeight: '82.5px' }}>Aseer !</div>
            </h1>
            <p className="text-lg font-montserrat font-bold text-white mt-8">
              One system . Total clatity
            </p>
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-aseer-purple to-[#336] border border-aseer-light-purple text-white font-montserrat font-semibold text-base hover:scale-110 hover:shadow-2xl transition-all duration-300 mt-8">
              Try Aseer
            </button>
          </div>

          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F1a0434040e4443baa014b330cc175222%2Fb1c9e0090339444ba94855a092f4d93b?format=webp&width=1436"
              alt="Aseer Analytics Dashboard"
              className="rounded-lg border border-white/10"
              style={{ width: '1051px', height: '522px', marginRight: '100px' }}
            />

            {/* Overlapping Explore Features Card */}
            <div className="absolute" style={{ bottom: '-128px', left: '-178px', width: '538px', top: '265px' }}>
              {/* Dark card with content */}
              <div className="rounded-2xl shadow-[0_4px_97px_-12px_rgba(0,0,0,0.25)] p-8 backdrop-blur-sm border border-aseer-dark/50" style={{ height: '250px', width: '400px', margin: '0 63px 11px 80px', backgroundColor: '#161644' }}>
                <div>
                  <div style={{ fontWeight: '500', fontSize: '30px', color: 'rgba(255, 255, 255, 1)' }}>
                    Explore
                  </div>
                  <h2 className="text-gray-400 font-inter font-medium leading-[75px]">
                    <div style={{ color: '#848FE1', fontWeight: '500', fontSize: '50px' }}>
                      Features
                    </div>
                  </h2>
                  <div className="flex flex-col gap-3 mt-6">
                    <button className="flex items-center gap-2 rounded-full border border-aseer-light-purple bg-aseer-purple text-aseer-dark font-inter text-sm font-medium hover:scale-105 hover:shadow-xl transition-all duration-300" style={{ width: '278px', height: '25px', padding: '12px 40px' }}>
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.54984 3.6719C4.89548 3.16227 4.53289 2.79969 4.02355 0.145301C4.01567 0.104412 3.99383 0.0675397 3.96172 0.0410225C3.92962 0.0145053 3.88929 0 3.84764 0C3.80603 0 3.76567 0.0145053 3.73357 0.0410225C3.70147 0.0675397 3.67961 0.104412 3.67175 0.145301C3.1624 2.79969 2.79982 3.16227 0.145297 3.6719C0.104419 3.67971 0.0675469 3.70156 0.0410274 3.73362C0.0145081 3.76573 0 3.80602 0 3.84763C0 3.88928 0.0145081 3.92957 0.0410274 3.96168C0.0675469 3.99374 0.104419 4.01559 0.145297 4.0234C2.79981 4.53289 3.1624 4.89517 3.67175 7.54983C3.67964 7.59069 3.70152 7.62755 3.73362 7.65403C3.76572 7.68052 3.80603 7.695 3.84764 7.695C3.88925 7.695 3.92958 7.68052 3.96168 7.65403C3.99379 7.62755 4.01563 7.59069 4.02355 7.54983C4.53289 4.89517 4.89548 4.53289 7.54984 4.0234C7.59074 4.01559 7.62759 3.99374 7.65412 3.96168C7.68064 3.92957 7.69516 3.88928 7.69516 3.84763C7.69516 3.80602 7.68064 3.76573 7.65412 3.73362C7.62759 3.70156 7.59074 3.67971 7.54984 3.6719Z" fill="#181947"/>
                      </svg>
                      <div style={{ fontSize: '12px', fontWeight: '500' }}>The Minds Behind the Nission !</div>
                    </button>
                    <div className="rounded-full border border-aseer-light-purple bg-white text-aseer-dark font-poppins text-sm font-medium text-center hover:scale-105 hover:shadow-xl transition-all duration-300" style={{ width: '122px', height: '25px', padding: '12px 24px 20px', margin: '0 auto 20px 0' }}>
                      Start Now
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
