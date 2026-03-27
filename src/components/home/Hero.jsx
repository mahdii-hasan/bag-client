import React from 'react';
import BannerSlider from './BannerSlider';
import PromoCard from './PromoCart';
import HeroPromoSection from './HeroPromoSection';

const Hero = () => {
    return (
        <div className='md:grid md:grid-cols-12 gap-3'>
            {/* hero slider section */}
            <div className="md:col-span-8">
                <BannerSlider/>
            </div>
            {/* hero offer section */}
            <div className="md:col-span-4 pt-2 md:pt-0">
                <HeroPromoSection/>
            </div>
        </div>
    );
};

export default Hero;