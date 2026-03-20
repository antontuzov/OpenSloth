import { motion, type SVGMotionProps } from 'framer-motion';

export const SlothIcon = (props: SVGMotionProps<SVGSVGElement>) => (
  <motion.svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    animate={{ rotate: [0, 2, 0, -2, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    {...props}
  >
    {/* Sloth body - earthy gradient */}
    <motion.ellipse
      cx="32" cy="40" rx="18" ry="14"
      fill="url(#sloth-gradient)"
      animate={{ scale: [1, 1.02, 1] }}
      transition={{ duration: 3, repeat: Infinity }}
    />
    
    {/* Face */}
    <circle cx="32" cy="28" r="12" fill="#6B7F7E" />
    
    {/* Eyes - animated blink */}
    <motion.circle
      cx="27" cy="26" r="3" fill="#1A1D1C"
      animate={{ scaleY: [1, 0.1, 1] }}
      transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
    />
    <motion.circle
      cx="37" cy="26" r="3" fill="#1A1D1C"
      animate={{ scaleY: [1, 0.1, 1] }}
      transition={{ duration: 4, repeat: Infinity, repeatDelay: 3, delay: 0.5 }}
    />
    
    {/* Smile */}
    <path d="M27 32 Q32 36 37 32" stroke="#1A1D1C" strokeWidth="2" fill="none" />
    
    {/* Arms holding branch */}
    <path d="M14 40 Q10 30 14 20" stroke="#474F4E" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M50 40 Q54 30 50 20" stroke="#474F4E" strokeWidth="3" fill="none" strokeLinecap="round" />
    
    {/* Branch */}
    <rect x="8" y="18" width="48" height="4" rx="2" fill="#856048" />
    
    <defs>
      <linearGradient id="sloth-gradient" x1="14" y1="26" x2="50" y2="54">
        <stop offset="0%" stopColor="#6B7F7E" />
        <stop offset="100%" stopColor="#474F4E" />
      </linearGradient>
    </defs>
  </motion.svg>
);
