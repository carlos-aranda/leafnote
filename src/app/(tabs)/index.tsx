import { router } from 'expo-router';

import { PlantList } from '@/features/plants/plant-list';

export default function CollectionScreen() {
  return (
    <PlantList
      onSelect={(id) => router.push({ pathname: '/plants/[id]', params: { id } })}
      onAdd={() => router.push('/plants/new')}
    />
  );
}
