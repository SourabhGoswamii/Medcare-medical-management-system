"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [mounted, setMounted] = useState(false);
  
  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Floating animation - using direct animate prop instead of variants
  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut" as const
    }
  };

  const pulseAnimation = {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut" as const
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-violet-50 text-gray-800 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-br from-teal-400/20 to-violet-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-tr from-violet-400/20 to-pink-400/20 rounded-full blur-3xl"
        />
      </div>

      {/* Navbar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="backdrop-blur-md bg-white/70 sticky top-0 z-50 shadow-sm border-b border-teal-100"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <motion.div 
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-violet-500 flex items-center justify-center shadow-lg"
            >
              <span className="text-2xl font-bold text-white">M</span>
            </motion.div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-teal-600 to-violet-600 bg-clip-text text-transparent">
                MedCare
              </h1>
              <p className="text-xs text-gray-500">Caring Beyond Limits</p>
            </div>
          </motion.div>
          <div className="flex items-center space-x-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/signin" className="font-medium text-teal-700 hover:text-violet-600 transition">
                Sign In
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/signup"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-violet-500 text-white font-medium shadow-md hover:shadow-lg transition"
              >
                Get Started
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-20 relative">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ y: y1, opacity }}
            className="space-y-8 relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-6xl font-extrabold leading-tight text-black">
                Empowering{" "}
                <motion.span 
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="bg-gradient-to-r from-teal-600 via-violet-600 to-pink-600 bg-clip-text text-transparent bg-[length:200%_auto]"
                >
                  Health with AI
                </motion.span>
              </h2>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-600 leading-relaxed"
            >
              Welcome to MedCare — where advanced AI meets compassionate care.
              Manage your health records, book appointments, and get real-time
              guidance with ease.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex space-x-5"
            >
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/signup"
                  className="px-8 py-4 bg-gradient-to-r from-teal-600 to-violet-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition"
                >
                  Start Now
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/about"
                  className="px-8 py-4 border-2 border-teal-400 text-teal-600 rounded-xl font-semibold hover:bg-teal-50 transition"
                >
                  Learn More
                </Link>
              </motion.div>
            </motion.div>

            {/* Floating Stats */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-8 pt-8"
            >
              {[
                { value: "15k+", label: "Users" },
                { value: "99.9%", label: "Uptime" },
                { value: "24/7", label: "Support" }
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-violet-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Illustration / Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            style={{ y: y2 }}
            className="grid grid-cols-2 gap-6 relative"
          >
            {[
              {
                color: "from-teal-100 to-teal-50",
                icon: "💊",
                title: "Health Records",
                text: "Securely stored and easy to share.",
                gradient: "from-teal-500 to-teal-600"
              },
              {
                color: "from-violet-100 to-violet-50",
                icon: "📅",
                title: "Smart Scheduling",
                text: "Book appointments instantly.",
                gradient: "from-violet-500 to-violet-600"
              },
              {
                color: "from-fuchsia-100 to-pink-50",
                icon: "🤖",
                title: "AI Assistant",
                text: "24/7 healthcare guidance.",
                gradient: "from-fuchsia-500 to-pink-600"
              },
              {
                color: "from-orange-100 to-amber-50",
                icon: "❤️",
                title: "Patient Care",
                text: "Personalized medical support.",
                gradient: "from-orange-500 to-amber-600"
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ 
                  scale: 1.1, 
                  rotate: i % 2 === 0 ? 5 : -5,
                  zIndex: 10
                }}
                className={`p-6 bg-gradient-to-br ${card.color} rounded-2xl shadow-lg relative overflow-hidden group cursor-pointer`}
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />
                <motion.div
                  animate={floatingAnimation}
                  className="text-4xl mb-3"
                >
                  {card.icon}
                </motion.div>
                <h3 className="font-semibold text-lg text-black">{card.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{card.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 bg-white/70 backdrop-blur-lg border border-teal-100 p-8 rounded-3xl shadow-lg relative overflow-hidden"
        >
          <motion.div
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-r from-teal-400/10 via-violet-400/10 to-pink-400/10 bg-[length:200%_auto]"
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
            {[
              { value: "15k+", label: "Active Users", icon: "👥" },
              { value: "99.9%", label: "Uptime", icon: "⚡" },
              { value: "97.5%", label: "Satisfaction", icon: "⭐" },
              { value: "900+", label: "Partners", icon: "🤝" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.1, y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <motion.div
                  animate={pulseAnimation}
                  className="text-4xl mb-2"
                >
                  {stat.icon}
                </motion.div>
                <div className="text-4xl font-bold bg-gradient-to-r from-teal-500 to-violet-600 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-black"
          >
            Why People Trust{" "}
            <span className="bg-gradient-to-r from-teal-600 to-violet-600 bg-clip-text text-transparent">
              MedCare
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-gray-600 text-lg"
          >
            Modern, secure, and intelligent healthcare at your fingertips.
          </motion.p>

          <div className="grid md:grid-cols-3 gap-10 mt-12">
            {[
              {
                title: "Blockchain Security",
                desc: "Your health data is stored with next-gen encryption for total control.",
                icon: "🛡️",
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                title: "AI Insights",
                desc: "Predictive analytics and recommendations tailored just for you.",
                icon: "⚙️",
                gradient: "from-violet-500 to-purple-500"
              },
              {
                title: "User Experience",
                desc: "Designed for simplicity, accessibility, and elegance.",
                icon: "🌈",
                gradient: "from-pink-500 to-rose-500"
              },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-white/70 backdrop-blur-lg border border-violet-100 rounded-2xl p-6 shadow-lg relative overflow-hidden group"
              >
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />
                <motion.div
                  animate={floatingAnimation}
                  className="text-5xl mb-4"
                >
                  {f.icon}
                </motion.div>
                <h3 className="font-semibold text-xl text-black">{f.title}</h3>
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-28"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center text-black"
          >
            Hear From Our Users
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[
              {
                name: "Sarah Johnson",
                role: "Patient",
                feedback:
                  "The AI assistant feels like a real doctor on call. I love how easy it is to track everything!",
                avatar: "👩‍⚕️",
                color: "from-teal-400 to-cyan-400"
              },
              {
                name: "Dr. Michael Chen",
                role: "Healthcare Provider",
                feedback:
                  "Scheduling and patient management have become seamless. Truly a game-changer!",
                avatar: "👨‍⚕️",
                color: "from-violet-400 to-purple-400"
              },
              {
                name: "Emily Rodriguez",
                role: "Caregiver",
                feedback:
                  "Managing family health records is so simple now. Highly recommend MedCare.",
                avatar: "👩‍💼",
                color: "from-pink-400 to-rose-400"
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                className="bg-white/80 backdrop-blur-lg border border-teal-100 p-6 rounded-2xl shadow-lg relative overflow-hidden group"
              >
                <motion.div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${t.color} rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity`}
                />
                <div className="flex items-center gap-3 mb-4">
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl"
                  >
                    {t.avatar}
                  </motion.div>
                  <div>
                    <div className="font-semibold text-lg text-black">{t.name}</div>
                    <div className="text-sm text-gray-500">{t.role}</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic">
                  "{t.feedback}"
                </p>
                <div className="flex gap-1 mt-3">
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="text-yellow-400"
                    >
                      ⭐
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-28 text-center bg-gradient-to-r from-teal-600 via-violet-600 to-pink-600 rounded-3xl p-12 shadow-2xl relative overflow-hidden"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 bg-white/10 rounded-full blur-3xl"
          />
          <div className="relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-white mb-4"
            >
              Ready to Transform Your Healthcare?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-teal-50 text-lg mb-8"
            >
              Join thousands of satisfied users today!
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/signup"
                className="inline-block px-10 py-4 bg-white text-violet-600 rounded-xl font-bold shadow-lg hover:shadow-xl transition"
              >
                Get Started Free
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-24 bg-gradient-to-r from-teal-600 to-violet-600 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-3">MedCare</h3>
            <p className="text-sm text-teal-50">
              Redefining healthcare with innovation and trust.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-teal-50">
              <motion.li whileHover={{ x: 5 }}><Link href="/about">About Us</Link></motion.li>
              <motion.li whileHover={{ x: 5 }}><Link href="/features">Features</Link></motion.li>
              <motion.li whileHover={{ x: 5 }}><Link href="/contact">Contact</Link></motion.li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-teal-50">
              <motion.li whileHover={{ x: 5 }}><Link href="/privacy">Privacy Policy</Link></motion.li>
              <motion.li whileHover={{ x: 5 }}><Link href="/terms">Terms</Link></motion.li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <p className="text-sm text-teal-50">
              support@medcare.com <br />
              1-800-MEDCARE
            </p>
          </div>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center py-4 bg-white/10 text-sm text-teal-50"
        >
          © {new Date().getFullYear()} MedCare — All Rights Reserved
        </motion.div>
      </motion.footer>
    </div>
  );
}
