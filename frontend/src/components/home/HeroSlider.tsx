import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { heroService } from '../../services/heroService';
import LoadingSpinner from '../common/LoadingSpinner';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const HeroSlider: React.FC = () => {
  const { data: slides, isLoading, error } = useQuery('heroSlides', heroService.getAll);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !slides || slides.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-r from-giakaa-blue to-blue-700">
        <div className="container-custom text-center text-white">
          <h1 className="heading-1 mb-6">Empowering Enterprise</h1>
          <p className="text-xl mb-8">AI-first consulting firm delivering measurable growth</p>
          <Link to="/blog" className="btn-primary bg-white text-giakaa-blue hover:bg-gray-100">
            Explore Our Insights
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="hero-slider relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={slides.length > 1}
        className="h-screen"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide._id}>
            <div className="relative h-screen">
              {/* Background Media */}
              {slide.mediaType === 'image' ? (
                <img
                  src={slide.mediaUrl}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              ) : (
                <video
                  src={slide.mediaUrl}
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-50" />

              {/* Content */}
              <div className="relative h-full flex items-center">
                <div className="container-custom">
                  <div className="max-w-3xl text-white">
                    <h1 className="heading-1 mb-6 animate-fade-in">
                      {slide.title}
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 animate-slide-up">
                      {slide.description}
                    </p>
                    <Link
                      to={slide.ctaLink}
                      className="inline-block btn-primary bg-giakaa-green hover:bg-green-600 animate-slide-up"
                    >
                      {slide.ctaText}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;