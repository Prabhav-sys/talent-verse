import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, Sparkles, Users, Trophy } from 'lucide-react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: "Discover Your Hidden Talents",
      subtitle: "Join thousands of young creators in competitions, workshops, and live events",
      image: "https://images.pexels.com/photos/8613082/pexels-photo-8613082.jpeg?auto=compress&cs=tinysrgb&w=800",
      cta: "Start Your Journey",
      ctaLink: "/signup"
    },
    {
      title: "Express Yourself Freely",
      subtitle: "Art, Music, Dance, Poetry, Coding - Find your passion and shine",
      image: "https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg?auto=compress&cs=tinysrgb&w=800",
      cta: "Explore Categories",
      ctaLink: "/categories"
    },
    {
      title: "Win Amazing Prizes",
      subtitle: "Certificates, scholarships, and recognition await talented participants",
      image: "https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=800",
      cta: "View Events",
      ctaLink: "/events"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-pink-900/80" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 animate-pulse">
          <Sparkles className="h-8 w-8 text-yellow-300" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          {slides[currentSlide].title}
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
          {slides[currentSlide].subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link
            to={slides[currentSlide].ctaLink}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 font-semibold text-lg"
          >
            {slides[currentSlide].cta}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          
          <button className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-purple-600 transition-all transform hover:scale-105 font-semibold text-lg">
            <Play className="mr-2 h-5 w-5" />
            Watch Demo
          </button>
        </div>

        {/* Quick Stats */}
        <div className="flex flex-wrap justify-center gap-8">
          <div className="flex items-center space-x-2">
            <Users className="h-6 w-6 text-yellow-300" />
            <span className="text-lg font-semibold">5,000+ Participants</span>
          </div>
          <div className="flex items-center space-x-2">
            <Trophy className="h-6 w-6 text-yellow-300" />
            <span className="text-lg font-semibold">200+ Events</span>
          </div>
          <div className="flex items-center space-x-2">
            <Sparkles className="h-6 w-6 text-yellow-300" />
            <span className="text-lg font-semibold">Unlimited Potential</span>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all"
      >
        <ArrowRight className="h-6 w-6 text-white rotate-180" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all"
      >
        <ArrowRight className="h-6 w-6 text-white" />
      </button>
    </section>
  );
};

export default HeroSection;