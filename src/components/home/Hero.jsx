import React from 'react';
import BannerSlider from './BannerSlider';
import PromoCard from './PromoCart';

const Hero = () => {
    return (
        <div className='md:grid md:grid-cols-12 gap-3'>
            {/* hero slider section */}
            <div className="md:col-span-8">
                <BannerSlider/>
            </div>
            {/* hero offer section */}
            <div className="flex gap-2 md:space-y-3 md:block md:col-span-4 pt-2 md:pt-0">
                <PromoCard/>
                <PromoCard/>
            </div>
        </div>
    );
};

export default Hero;