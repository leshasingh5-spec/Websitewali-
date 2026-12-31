import { useState } from 'react';
import PosterSite from '@/components/PosterSite';

export default function App() {
  // key remounts PosterSite when navigating back from a demo page,
  // restoring scroll position state cleanly.
  const [demoKey, setDemoKey] = useState(0);
  return <PosterSite key={demoKey} />;
}
