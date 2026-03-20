import { motion } from 'framer-motion';
import type { SectionMeta } from '../../types/quiz';

interface SectionBannerProps {
  section: SectionMeta;
}

export default function SectionBanner({ section }: SectionBannerProps) {
  return (
    <motion.div
      className="section-banner"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <h2 className="section-banner__title">{section.title}</h2>
      <p className="section-banner__subtitle">{section.subtitle}</p>
      <div className="section-banner__divider" />
    </motion.div>
  );
}
