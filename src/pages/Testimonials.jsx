import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Quote, ArrowRight, MessageCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { waLink, generalMsg } from '../data/courses';
import useFetch from '../hooks/useFetch';

const avatarBg = [
  'from-[#f7c948] to-[#b8860b]',
  'from-[#b8860b] to-[#8a6d0b]',
  'from-[#d4af37] to-[#8a6d0b]',
];

const Testimonials = () => {
  // API integration: testimonials are fetched over HTTP (hook handles loading / error / retry)
  const { data, loading, error, retry } = useFetch(`${import.meta.env.BASE_URL}data/testimonials.json`);
  const testimonials = data ?? [];

  return (
    <div className="bg-site min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-hero py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-xs font-semibold text-white tracking-widest uppercase">Student Testimonials</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-3 mb-6">What Our Students Say</h1>
            <p className="text-white/75 text-lg leading-relaxed">
              Here's what our learners have to say about their experience at Kusblaks. We're a newly launched institute,
              so this page will keep growing as more batches complete their training.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="max-w-[1400px] mx-auto px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-site rounded-3xl border border-white/40 p-8 flex flex-col md:flex-row items-center justify-between gap-8 bubble-hover"
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">New institute, honest promises</h3>
            <p className="text-sm text-white/75 max-w-md">
              Kusblaks is newly launched — instead of unverified numbers, here are the facts you can count on.
            </p>
          </div>
          <div className="flex flex-wrap gap-10 text-center">
            <div>
              <p className="text-3xl font-bold text-white">7</p>
              <p className="text-xs text-white/75 mt-1">Courses Offered</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">3-Day</p>
              <p className="text-xs text-white/75 mt-1">Free Demo Session</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">Live</p>
              <p className="text-xs text-white/75 mt-1">Online Classes</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials Grid */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        {/* Conditional rendering: loading / error / loaded */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-white/75">
            <Loader2 className="w-8 h-8 animate-spin mb-4" />
            <p className="text-sm">Loading testimonials…</p>
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-20 text-center border border-white/30 rounded-3xl">
            <AlertTriangle className="w-10 h-10 text-white mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Couldn't load testimonials</h3>
            <p className="text-white/75 text-sm mb-6">{error}</p>
            <button onClick={retry} className="btn-gold px-6 py-3 rounded-xl text-sm font-semibold">
              Try again
            </button>
          </div>
        )}

        {!loading && !error && testimonials.length === 0 && (
          <div className="max-w-2xl mx-auto text-center border border-white/30 rounded-3xl p-10">
            <h3 className="text-xl font-bold text-white mb-2">No reviews yet — and we won't fake them</h3>
            <p className="text-white/75 text-sm">
              Kusblaks is newly launched, so we don't have student reviews to show yet. Complete the free 3-day demo
              and be one of our first success stories.
            </p>
          </div>
        )}

        {!loading && !error && testimonials.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (idx % 3) * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-site rounded-3xl p-8 border border-white/40 hover:border-white hover:shadow-2xl hover:shadow-white/20 transition-all bubble-hover flex flex-col"
              >
                <Quote className="w-8 h-8 text-white/40 mb-4" />
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#b8860b] text-white" />
                  ))}
                </div>
                <p className="text-white/75 text-sm leading-relaxed mb-6 italic flex-grow">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${avatarBg[idx % 3]} flex items-center justify-center text-white font-bold text-sm`}>
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-xs text-white/75">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-site py-16 border-t border-white/40">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Become Our Next Success Story</h2>
          <p className="text-white/75 text-lg mb-8">Join Kusblaks and start building your tech career today.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/courses"
              className="btn-gold bubble-hover px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition-all inline-flex items-center gap-2"
            >
              <ArrowRight className="w-5 h-5" /> Explore Courses
            </Link>
            <a
              href={waLink(generalMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-green-500 text-white font-semibold hover:bg-green-600 transition-all inline-flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
