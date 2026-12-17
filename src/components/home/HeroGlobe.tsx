import { FlagGlobe } from '@/components/ui/flag-globe';
import { globeMarkets } from './homeContent';

const regionNames = new Intl.DisplayNames(['tr'], { type: 'region' });
const MARKERS = globeMarkets.map((code) => ({ code, label: regionNames.of(code) ?? code }));

// Split into its own chunk: cobe and the flag set only load with the hero.
// Light rendering on the brand kit's arctic palette.
export default function HeroGlobe() {
  return (
    <FlagGlobe
      markers={MARKERS}
      dark={false}
      stars={false}
      baseColor="#EAF4FF"
      glowColor="#AFD8FF"
      phi={-2.25}
      theta={0.32}
      altitude={0.16}
      rotationSpeed={0.06}
      className="mx-auto"
      style={{ width: 'min(580px, 100%)' }}
      aria-label={`${MARKERS.length} hedef pazarı gösteren dünya küresi. Döndürmek için sürükleyin veya ok tuşlarını kullanın.`}
    />
  );
}
