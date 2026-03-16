import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  FiFileText, 
  FiLink, 
  FiMessageCircle, 
  FiLayout, 
  FiMail 
} from 'react-icons/fi';

const Services = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const services = [
    {
      icon: FiFileText,
      title: 'Guest Posting Services',
      description: 'Get published on high-authority websites in your niche. I handle everything from outreach to content creation, ensuring your brand gets the visibility it deserves.',
      features: ['Authority Site Outreach', 'Content Writing', 'Publication Management', 'Link Monitoring'],
    },
    {
      icon: FiLink,
      title: 'Link Building Campaigns',
      description: 'Strategic link building that improves your domain authority and drives organic traffic. Custom campaigns tailored to your industry and goals.',
      features: ['Competitor Analysis', 'Link Prospect Research', 'Outreach Execution', 'Performance Tracking'],
    },
    {
      icon: FiMessageCircle,
      title: 'SEO Consultation',
      description: 'One-on-one consultation to analyze your website and create a custom SEO strategy. Get expert insights to accelerate your growth.',
      features: ['Website Audit', 'Strategy Development', 'Action Plan', 'Ongoing Support'],
    },
    {
      icon: FiLayout,
      title: 'Content Strategy',
      description: 'Develop content that ranks, engages, and converts your target audience. Data-driven approach to content planning and execution.',
      features: ['Keyword Research', 'Content Calendar', 'SEO Optimization', 'Performance Analysis'],
    },
    {
      icon: FiMail,
      title: 'Outreach Management',
      description: 'End-to-end outreach management to build relationships and secure quality placements. Professional communication that gets results.',
      features: ['Prospect List Building', 'Personalized Outreach', 'Follow-up Management', 'Relationship Building'],
    },
  ];

  return (
    <div ref={containerRef} className="relative bg-white section-padding overflow-hidden">
      <div className="section-container">
        {/* Section Header */}
        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm font-medium text-gray-500 tracking-widest uppercase mb-4 block"
          >
            What I Offer
          </motion.span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl"
            >
              Services I Offer
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block w-32 h-1 bg-black origin-left"
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mt-4"
          >
            Comprehensive SEO solutions tailored to your needs
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: 0.4 + index * 0.1,
                ease: [0.16, 1, 0.3, 1]
              }}
              className={`group ${index === services.length - 1 && services.length % 2 !== 0 ? 'md:col-span-2 md:max-w-2xl md:mx-auto' : ''}`}
            >
              <motion.div
                whileHover={{ y: -5 }}
                className="relative bg-gray-50 rounded-3xl p-8 lg:p-10 transition-all duration-500 
                           border border-transparent hover:border-black/10 hover:bg-white hover:shadow-xl
                           overflow-hidden"
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent opacity-0 
                                group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ 
                      delay: 0.5 + index * 0.1, 
                      type: 'spring', 
                      stiffness: 200 
                    }}
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mb-6
                               group-hover:bg-gray-800 transition-colors duration-300"
                  >
                    <service.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="font-display font-semibold text-2xl mb-4 group-hover:translate-x-2 
                                 transition-transform duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, featureIndex) => (
                      <motion.span
                        key={feature}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.7 + index * 0.1 + featureIndex * 0.05 }}
                        className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm
                                   group-hover:border-black/20 group-hover:bg-gray-50 transition-all duration-300"
                      >
                        {feature}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-black/5 to-transparent 
                                rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500 mb-4">
            Need a custom solution? I can tailor my services to meet your specific requirements.
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 text-black font-semibold hover:underline"
          >
            Let&apos;s discuss your project
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
