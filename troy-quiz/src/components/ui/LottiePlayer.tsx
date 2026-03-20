import Lottie from 'lottie-react';
import { useState, useEffect } from 'react';

interface LottiePlayerProps {
  path: string;
  loop?: boolean;
  autoplay?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export default function LottiePlayer({
  path,
  loop = true,
  autoplay = true,
  className,
  style,
}: LottiePlayerProps) {
  const [animationData, setAnimationData] = useState<unknown>(null);

  useEffect(() => {
    fetch(path)
      .then((res) => res.json())
      .then(setAnimationData)
      .catch(() => {
        // Lottie file not available, fail silently
      });
  }, [path]);

  if (!animationData) return null;

  return (
    <Lottie
      animationData={animationData}
      loop={loop}
      autoplay={autoplay}
      className={className}
      style={style}
    />
  );
}
