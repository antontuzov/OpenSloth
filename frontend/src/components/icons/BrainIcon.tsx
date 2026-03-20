import { motion, type SVGMotionProps } from 'framer-motion';

export const BrainIcon = (props: SVGMotionProps<SVGSVGElement>) => (
  <motion.svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* Brain outline */}
    <motion.path
      d="M20 32C20 24 26 18 32 18C38 18 44 24 44 32C44 40 38 46 32 46C26 46 20 40 20 32Z"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 3, repeat: Infinity }}
    />
    
    {/* Neural connections - animated glow */}
    <motion.circle
      cx="28" cy="28" r="2"
      fill="currentColor"
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
    <motion.circle
      cx="36" cy="28" r="2"
      fill="currentColor"
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
    />
    <motion.circle
      cx="32" cy="34" r="2"
      fill="currentColor"
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
    />
    
    {/* Connection lines */}
    <motion.path
      d="M28 28L32 34L36 28"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      animate={{ opacity: [0.3, 0.8, 0.3] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
    
    {/* Outer neural sparks */}
    <motion.circle
      cx="24" cy="32" r="1.5"
      fill="currentColor"
      animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
      transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
    />
    <motion.circle
      cx="40" cy="32" r="1.5"
      fill="currentColor"
      animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
      transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
    />
    <motion.circle
      cx="32" cy="24" r="1.5"
      fill="currentColor"
      animate={{ opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }}
      transition={{ duration: 1.5, repeat: Infinity, delay: 0.8 }}
    />
  </motion.svg>
);
