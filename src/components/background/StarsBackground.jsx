import { motion } from 'framer-motion';

const createStars = () => {
  const starCount = 100;
  const colors = [
    '#6366f1', // Indigo
    '#c084fc', // Purple
    '#38bdf8', // Sky Blue
    '#a855f7', // Purple
    '#64748b', // Slate
  ];

  return Array.from({ length: starCount }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    duration: Math.random() * 4 + 3,
    delay: Math.random() * 5,
  }));
};

const STARS = createStars();

const StarsBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-white/10">
      {/* Light Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white opacity-90" />
      
      {/* Animated Colored Stars/Dots */}
      {STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            backgroundColor: star.color,
            opacity: 0.15,
            filter: 'blur(1px)',
          }}
          animate={{
            opacity: [0.05, 0.2, 0.05],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Soft Nebula Effects for Light Theme */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-200/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-200/20 rounded-full blur-[120px]" />
    </div>
  );
};

export default StarsBackground;
