import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiExternalLink, FiArrowUpRight } from 'react-icons/fi';
import portfolio1 from '../assets/portfolio-1.png';
import portfolio2 from '../assets/portfolio-2.png';
import portfolio3 from '../assets/portfolio-3.png';
import portfolio4 from '../assets/portfolio-4.png';
import portfolio5 from '../assets/portfolio-5.png';

const Portfolio = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  const projects = [
    {
      image: portfolio1,
      title: 'Wondershare',
      category: 'SEO & Link Building',
      description: 'Comprehensive SEO campaign for leading software company, resulting in 150% increase in organic traffic.',
      results: ['150% Traffic Increase', '200+ Quality Backlinks', 'DA Improvement: 45 to 62'],
      link: '#',
    },
    {
      image: portfolio2,
      title: 'Zingfront',
      category: 'Outreach Campaign',
      description: 'Strategic outreach campaign for marketing platform, securing placements on top-tier industry sites.',
      results: ['50+ Guest Posts', 'Brand Authority Boost', 'Lead Generation +80%'],
      link: '#',
    },
    {
      image: portfolio3,
      title: 'EaseUS',
      category: 'Content Strategy',
      description: 'Content strategy and guest posting initiative for data recovery software company.',
      results: ['100+ Articles Published', 'Keyword Rankings Improved', 'Organic Growth 120%'],
      link: '#',
    },
    {
      image: portfolio4,
      title: 'HitPaw',
      category: 'Link Building',
      description: 'Link building campaign for multimedia software, focusing on tech and creative industry sites.',
      results: ['300+ Backlinks Acquired', 'Referral Traffic +200%', 'Conversion Rate +35%'],
      link: '#',
    },
    {
      image: portfolio5,
      title: 'PicWish',
      category: 'SEO Optimization',
      description: 'SEO optimization for AI photo editing tool, targeting competitive keywords in the creative space.',
      results: ['Top 10 Rankings: 50+ Keywords', 'Organic Traffic +180%', 'User Engagement +65%'],
      link: '#',
    },
  ];

  return (
    <div ref={containerRef} className="relative bg-gray-50 section-padding overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sm font-medium text-gray-500 tracking-widest uppercase mb-4 block"
          >
            Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-4"
          >
            My Portfolio
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Recent projects and client work that showcase my expertise
          </motion.p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 80, rotateX: 10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ 
                duration: 0.7, 
                delay: 0.3 + index * 0.12,
                ease: [0.16, 1, 0.3, 1]
              }}
              className={`group ${index === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <motion.div
                whileHover={{ y: -10 }}
                className="relative bg-white rounded-3xl overflow-hidden shadow-card 
                           hover:shadow-hover transition-all duration-500"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    whileHover={{ scale: 1.08 }}
                  />
                  
                  {/* Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-black/80 flex flex-col justify-end p-6"
                  >
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <h4 className="text-white font-semibold mb-3">Key Results:</h4>
                      <ul className="space-y-2">
                        {project.results.map((result, resultIndex) => (
                          <motion.li
                            key={result}
                            initial={{ x: -20, opacity: 0 }}
                            whileHover={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.15 + resultIndex * 0.05 }}
                            className="flex items-center gap-2 text-gray-300 text-sm"
                          >
                            <span className="w-1.5 h-1.5 bg-white rounded-full" />
                            {result}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </motion.div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display font-semibold text-xl group-hover:text-gray-700 
                                   transition-colors">
                      {project.title}
                    </h3>
                    <motion.a
                      href={project.link}
                      whileHover={{ scale: 1.1, rotate: 45 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center
                                 group-hover:bg-black group-hover:text-white transition-all duration-300"
                    >
                      <FiArrowUpRight className="w-5 h-5" />
                    </motion.a>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-black rounded-lg
                       font-medium transition-all duration-300 hover:bg-black hover:text-white group"
          >
            View All Projects
            <FiExternalLink className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Portfolio;
