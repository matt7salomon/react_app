import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Github, Linkedin, Mail, ChevronDown, Code, Database, Cloud, Cpu, Award, Briefcase, GraduationCap, ArrowUpRight } from 'lucide-react';

const Portfolio = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const stats = [
    { label: 'Production Systems', value: '10+', icon: Cpu },
    { label: 'Patents Approved', value: '3', icon: Award },
    { label: 'Years Experience', value: '10+', icon: Briefcase },
    { label: 'PhD Research', value: 'Texas A&M', icon: GraduationCap }
  ];

  const projects = [
    {
      title: 'Legal RAG Chatbot',
      subtitle: 'GPT-4 + Azure ML Ecosystem',
      description: 'Production RAG system vectorizing thousands of multilingual legal files. Innovative hybrid search with Azure Search AI achieving sub-second response times. FastAPI backend on Posit-connect, Chainlit/Streamlit frontend.',
      tags: ['GPT-4', 'RAG', 'LangChain', 'Azure ML', 'FastAPI'],
      status: 'Production',
      link: 'https://drive.google.com/file/d/1o_J68BnDYy5TzBcv5TICBFB9mJMZPYDr/view?pli=1',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'LLM Feature Extraction',
      subtitle: 'Fine-tuned GPT-3.5 & GPT-4o',
      description: 'Automated legal document processing replacing hundreds of manual hours. Fine-tuned on 3,100 complaints with OCR pipeline. Achieved 80-98% accuracy validated by Mistral AI.',
      tags: ['GPT-4o', 'Fine-tuning', 'Azure ML', 'OCR'],
      status: 'Production',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Healthcare Risk Model',
      subtitle: 'Medical + RX Prediction',
      description: 'Enterprise risk evaluation for small corporate accounts. Production system with periodic retraining to adjust for medication inflation and model drift. Extended prescription-only to Med+RX model.',
      tags: ['Healthcare', 'Risk Modeling', 'Production'],
      status: 'Active - Periodic Retraining',
      gradient: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'Recommendation Engine',
      subtitle: 'Spark-based ML System',
      description: 'Production recommendation system serving millions of users. Executes twice daily with recency weighting and cold-start algorithm. Currently deployed at major telecommunications company.',
      tags: ['Spark', 'MLlib', 'Production'],
      status: 'Production - 5+ Years',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      title: 'Real-time Object Detection',
      subtitle: 'YOLO for Automotive',
      description: 'Deep learning system for dashcam analysis detecting pedestrians, vehicles, and road signs. Implemented in TensorFlow, Caffe, PyTorch, and MXNet. Deployed to Japanese automotive manufacturer.',
      tags: ['YOLO', 'Computer Vision', 'TensorFlow', 'PyTorch'],
      status: 'Production Deployed',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      title: 'Context-Based Retail Search',
      subtitle: 'Intent-Aware Product Discovery',
      description: 'Revolutionary LLM-powered shopping assistant understanding user intent beyond keywords. Filters by attributes and integrates with in-store systems for shelf location.',
      tags: ['LLM', 'Retail', 'Product Search'],
      status: 'Production',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      title: 'Fraud Detection System',
      subtitle: 'AdaBoost Classifier',
      description: 'Advanced feature engineering achieving ~95% accuracy, precision, and recall. Reduced response time from 4 days to minutes. Champion model outperformed neural networks on production data.',
      tags: ['AdaBoost', 'Feature Engineering', 'Classification'],
      status: 'Production',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Llama2 Product Assistant',
      subtitle: 'Technical Knowledge Base',
      description: 'Fine-tuned Llama2 on Databricks for account executives. Trained on historical engineer-customer chat scripts. Reduced technical personnel dependencies.',
      tags: ['Llama2', 'Databricks', 'Fine-tuning'],
      status: 'Production',
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  const expertise = [
    { category: 'LLMs & Gen AI', icon: Code, items: ['GPT-4, Llama, BERT Fine-tuning', 'RAG Systems', 'Prompt Engineering', 'Zero/Few-shot Learning'] },
    { category: 'ML & DL', icon: Database, items: ['Classical ML', 'Deep Learning', 'Computer Vision', 'NLP & Transformers'] },
    { category: 'Infrastructure', icon: Cloud, items: ['AWS, Azure, GCP', 'Databricks, Snowflake', 'MLOps & Production', 'Distributed Computing'] },
    { category: 'Frameworks', icon: Cpu, items: ['PySpark (Expert)', 'TensorFlow, PyTorch', 'Scikit-learn, MLlib', 'LangChain, Transformers'] }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const FloatingParticle = ({ delay }) => (
    <motion.div
      className="absolute w-1 h-1 bg-blue-500 rounded-full"
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
        y: [0, -100],
        x: [0, Math.random() * 100 - 50]
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 2
      }}
      style={{
        left: `${Math.random() * 100}%`,
        top: '100%'
      }}
    />
  );

  return (
    <div className="min-h-screen bg-black text-gray-100 overflow-x-hidden">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-50 origin-left"
        style={{ scaleX }}
      />

      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-purple-950/20 to-pink-950/20" />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-black/50 backdrop-blur-xl z-40 border-b border-gray-800/50"
      >
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <motion.h1
            className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            Matt Salomon
          </motion.h1>
          <div className="hidden md:flex space-x-1">
            {['About', 'Expertise', 'Projects', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-4 py-2 rounded-lg text-gray-300 hover:text-white transition-colors relative group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>
        </nav>
      </motion.header>

      <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        {[...Array(20)].map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.2} />
        ))}
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium">
                PhD • AI/ML Engineer • Technical Leader
              </span>
            </motion.div>

            <motion.h2
              className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Building Production
              </span>
              <br />
              <span className="text-white">AI Systems at Scale</span>
            </motion.h2>

            <motion.p
              className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Prototyping and operationalizing large-scale AI/ML systems from classical ML to state-of-the-art LLMs on multimillion-row, multimodal datasets
            </motion.p>

            <motion.div
              className="flex justify-center gap-4 mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.a
                href="#projects"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-semibold text-lg shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transition-shadow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.a>
              <motion.a
                href="https://github.com/matt7salomon"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-gray-800/50 border border-gray-700 rounded-xl font-semibold text-lg backdrop-blur-sm hover:bg-gray-800 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="inline-block w-5 h-5 mr-2" />
                GitHub
              </motion.a>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeInUp}
                  className="relative group"
                  whileHover={{ y: -5 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                  <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                    <stat.icon className="w-8 h-8 text-blue-400 mb-3 mx-auto" />
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-gray-600" />
        </motion.div>
      </section>

      <section id="about" className="relative py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h3
              className="text-5xl font-bold mb-16 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                About Me
              </span>
            </motion.h3>

            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                  <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
                    <h4 className="text-2xl font-semibold mb-4 text-blue-400">Education & Background</h4>
                    <p className="text-gray-300 leading-relaxed">
                      Graduated as the <span className="text-white font-semibold">1st student in my undergraduate class</span> and 
                      received my <span className="text-white font-semibold">PhD from Texas A&M University</span>. Currently prototyping 
                      and operationalizing large-scale AI/ML systems spanning classical ML to state-of-the-art LLMs.
                    </p>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                  <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
                    <h4 className="text-2xl font-semibold mb-4 text-purple-400">Current Focus</h4>
                    <p className="text-gray-300 leading-relaxed">
                      Day-to-day work spans <span className="text-white font-semibold">Python/Spark development</span>, 
                      <span className="text-white font-semibold"> cloud MLOps</span>, and 
                      <span className="text-white font-semibold"> technical leadership</span> of cross-functional teams on 
                      multimillion-row, multimodal datasets.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 h-full">
                  <h4 className="text-2xl font-semibold mb-6 text-pink-400">Key Achievements</h4>
                  <ul className="space-y-4">
                    {[
                      'Delivered 10+ 0-to-1 products to production',
                      '3 approved patents in petrochemical process optimization',
                      'Systems serving millions of users in production',
                      'Expertise across healthcare, retail, telecom, legal sectors',
                      'Expert in Python, Spark, SQL, and Linux',
                      'Cross-functional technical leadership'
                    ].map((achievement, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-2" />
                        <span className="text-gray-300">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="expertise" className="relative py-32 px-6 bg-gradient-to-b from-transparent via-gray-900/50 to-transparent">
        <div className="container mx-auto max-w-6xl">
          <motion.h3
            className="text-5xl font-bold mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Technical Expertise
            </span>
          </motion.h3>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {expertise.map((area, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 h-full group-hover:border-gray-700 transition-colors">
                  <area.icon className="w-12 h-12 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h4 className="text-xl font-semibold mb-4 text-white">{area.category}</h4>
                  <ul className="space-y-2">
                    {area.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="text-sm text-gray-400 flex items-start space-x-2">
                        <span className="text-blue-400 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="projects" className="relative py-32 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.h3
            className="text-5xl font-bold mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </motion.h3>

          <motion.div
            className="grid md:grid-cols-2 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="relative group cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 rounded-3xl blur-2xl transition-opacity duration-500`} />
                <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-3xl p-8 h-full group-hover:border-gray-700 transition-all overflow-hidden">
                  <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${project.gradient} opacity-10 rounded-full blur-3xl`} />
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-sm text-gray-400">{project.subtitle}</p>
                      </div>
                      {project.link && (
                        <motion.a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                          whileHover={{ scale: 1.1, rotate: 45 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <ArrowUpRight className="w-5 h-5 text-blue-400" />
                        </motion.a>
                      )}
                    </div>

                    <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

                    <div className="mb-4">
                      <div className={`inline-block px-3 py-1 bg-gradient-to-r ${project.gradient} bg-opacity-20 text-white text-xs font-medium rounded-full border border-white/20`}>
                        {project.status}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIdx) => (
                        <motion.span
                          key={tagIdx}
                          className="px-3 py-1 bg-gray-800/50 text-gray-300 text-xs rounded-lg border border-gray-700"
                          whileHover={{ scale: 1.05, backgroundColor: 'rgba(55, 65, 81, 0.8)' }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.a
              href="https://github.com/matt7salomon"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-semibold text-lg shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-6 h-6" />
              <span>View All Projects on GitHub</span>
              <ArrowUpRight className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="relative py-32 px-6 bg-gradient-to-b from-transparent via-gray-900/50 to-black">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-5xl font-bold mb-8">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Let's Build Something Amazing
              </span>
            </h3>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Interested in collaborating on production AI/ML systems or discussing technical challenges?
            </p>

            <motion.div
              className="flex justify-center gap-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.a
                href="https://github.com/matt7salomon"
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-8 py-4 bg-gray-900 border border-gray-800 rounded-xl font-semibold backdrop-blur-sm hover:border-gray-700 transition-colors"
              >
                <Github className="w-6 h-6" />
                <span>GitHub</span>
              </motion.a>

              <motion.a
                href="#contact"
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-8 py-4 bg-gray-900 border border-gray-800 rounded-xl font-semibold backdrop-blur-sm hover:border-gray-700 transition-colors"
              >
                <Mail className="w-6 h-6" />
                <span>Contact</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <footer className="relative py-12 px-6 border-t border-gray-900">
        <div className="container mx-auto text-center">
          <motion.p
            className="text-gray-500"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            © 2024 Matt Salomon. Built with React + Framer Motion + Tailwind CSS.
          </motion.p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
