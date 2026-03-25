import React from 'react';
import BannerSlider from './BannerSlider';
import PromoCard from './PromoCart';

const Hero = () => {
    return (
        <div className='md:grid md:grid-cols-12 gap-3 space-y-3'>
            {/* hero slider section */}
            <div className="md:col-span-8">
                <BannerSlider/>
            </div>
            {/* hero offer section */}
            <div className="flex gap-2 md:block md:col-span-4 space-y-3">
                <PromoCard/>
                <PromoCard/>
            </div>
        </div>
    );
};

export default Hero;