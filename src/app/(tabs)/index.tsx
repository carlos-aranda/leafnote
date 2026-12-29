import { router } from 'expo-router';

import { PlantList } from '@/features/plants/plant-list';
import { GlowScreen } from '@/ui/glow-screen';

export default function CollectionScreen() {
  return (
    <GlowScreen>
      <PlantList
        onSelect={(id) => router.push({ pathname: '/plants/[id]', params: { id } })}
        onAdd={() => router.push('/plants/new')}
      />
    </GlowScreen>
  );
}
