import { motion, type SVGMotionProps } from 'framer-motion';

export const PlugIcon = (props: SVGMotionProps<SVGSVGElement>) => (
  <motion.svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* Plug body */}
    <motion.rect
      x="24" y="20" width="16" height="20" rx="3"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      animate={{ y: [0, -2, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
    
    {/* Plug prongs */}
    <motion.path
      d="M28 40V48M36 40V48"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    />
    
    {/* Socket */}
    <motion.rect
      x="22" y="48" width="20" height="8" rx="2"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
    />
    
    {/* Connection spark on hover */}
    <motion.circle
      cx="32" cy="46" r="2"
      fill="currentColor"
      initial={{ opacity: 0, scale: 0 }}
      whileHover={{ opacity: 1, scale: 1.5 }}
      transition={{ duration: 0.2 }}
    />
    
    {/* Cable */}
    <motion.path
      d="M32 20V12"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      animate={{ pathLength: [0.8, 1, 0.8] }}
      transition={{ duration: 3, repeat: Infinity }}
    />
  </motion.svg>
);
