import {
  Atom,
  Compass,
  Feather,
  Flame,
  Layers,
  Plane,
  Shield,
  Wrench,
  Zap,
} from 'lucide-react';
import type { AlloyCategory } from '../types';

export function CategoryIcon({
  iconKey,
  className = 'h-5 w-5',
}: {
  iconKey: AlloyCategory['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'atom':
      return <Atom className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'feather':
      return <Feather className={className} aria-hidden="true" />;
    case 'plane':
      return <Plane className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'wrench':
    default:
      return <Wrench className={className} aria-hidden="true" />;
  }
}
