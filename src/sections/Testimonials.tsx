import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiMessageSquare } from 'react-icons/fi';
import testimonial1 from '../assets/testimonial-1.png';
import testimonial2 from '../assets/testimonial-2.png';
import testimonial3 from '../assets/testimonial-3.png';
import testimonial4 from '../assets/testimonial-4.png';

const Testimonials = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      image: testimonial1,
      name: 'John Smith',
      role: 'Marketing Director',
      company: 'Wondershare',
      quote: 'Usman delivered exceptional results for our SEO campaign. His link building strategy significantly improved our domain authority and organic traffic. The quality of backlinks he secured was outstanding.',
      rating: 5,
    },
    {
      image: testimonial2,
      name: 'Sarah Johnson',
      role: 'CEO',
      company: 'Zingfront',
      quote: 'Professional, reliable, and results-driven. Usman\'s outreach skills are unmatched in the industry. He helped us secure placements on sites we never thought possible. Highly recommended!',
      rating: 5,
    },
    {
      image: testimonial3,
      name: 'Michael Chen',
      role: 'Product Manager',
      company: 'EaseUS',
      quote: 'Working with Usman was a game-changer for our organic traffic. His content strategy and guest posting services delivered measurable results within the first three months.',
      rating: 5,
    },
    {
      image: testimonial4,
      name: 'Emily Davis',
      role: 'Founder',
      company: 'HitPaw',
      quote: 'The guest posts Usman secured for us were on top-tier sites that really moved the needle for our SEO. Quality work every time, delivered on schedule. A true professional.',
      rating: 5,
    },
    {
      image: testimonial4,
      name: 'Ali Ikram',
      role: 'Founder',
      company: 'HitPaw',
      quote: 'The guest posts Usman secured for us were on top-tier sites that really moved the needle for our SEO. Quality work every time, delivered on schedule. A true professional.',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div ref={containerRef} className="relative bg-white section-padding overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm font-medium text-gray-500 tracking-widest uppercase mb-4 block"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-4"
          >
            What Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Testimonials from satisfied clients around the world
          </motion.p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Quote Icon */}
          <motion.div
            initial={{ opacity: 0, rotate: -10 }}
            animate={isInView ? { opacity: 0.1, rotate: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute -top-8 left-0 lg:-left-16"
          >
            <FiMessageSquare className="w-24 h-24 lg:w-32 lg:h-32 text-black" />
          </motion.div>

          {/* Cards Container */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="bg-gray-50 rounded-3xl p-8 lg:p-12"
              >
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                  {/* Avatar */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="relative"
                  >
                    <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                      <img
                        src={testimonials[activeIndex].image}
                        alt={testimonials[activeIndex].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Rating Stars */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1 bg-black rounded-full px-3 py-1">
                      {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                        <motion.svg
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.4 + i * 0.1 }}
                          className="w-4 h-4 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </motion.svg>
                      ))}
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 text-center lg:text-left">
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-lg lg:text-xl text-gray-700 leading-relaxed mb-6 italic"
                    >
                      &ldquo;{testimonials[activeIndex].quote}&rdquo;
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <h4 className="font-display font-semibold text-xl">
                        {testimonials[activeIndex].name}
                      </h4>
                      <p className="text-gray-500">
                        {testimonials[activeIndex].role}, {testimonials[activeIndex].company}
                      </p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center
                         hover:bg-black hover:text-white hover:border-black transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <FiChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex ? 'bg-black w-8' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center
                         hover:bg-black hover:text-white hover:border-black transition-all duration-300"
              aria-label="Next testimonial"
            >
              <FiChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20"
        >
          <p className="text-center text-gray-500 text-sm mb-8">Trusted by leading companies</p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {['Wondershare', 'Zingfront', 'EaseUS', 'HitPaw', 'PicWish'].map((company, index) => (
              <motion.div
                key={company}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-display font-bold text-gray-300 hover:text-gray-500 
                           transition-colors duration-300 cursor-default"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Testimonials;
