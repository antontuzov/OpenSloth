import { motion, type SVGMotionProps } from 'framer-motion';

export const CodeIcon = (props: SVGMotionProps<SVGSVGElement>) => (
  <motion.svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* Terminal background */}
    <motion.rect
      x="12" y="16" width="40" height="32" rx="3"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      animate={{ scale: [1, 1.02, 1] }}
      transition={{ duration: 4, repeat: Infinity }}
    />
    
    {/* Code brackets - typing animation */}
    <motion.path
      d="M22 28L18 32L22 36"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    />
    <motion.path
      d="M42 28L46 32L42 36"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    />
    
    {/* Cursor - blinking */}
    <motion.rect
      x="28" y="30" width="2" height="4"
      fill="currentColor"
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 1, repeat: Infinity }}
    />
    
    {/* Code lines */}
    <motion.line
      x1="20" y1="38" x2="36" y2="38"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    />
    <motion.line
      x1="20" y1="42" x2="32" y2="42"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 0.8 }}
    />
  </motion.svg>
);
