import { router } from 'expo-router';

import { PlantList } from '@/features/plants/plant-list';
import { useIsWide } from '@/features/shell/use-is-wide';
import { Message } from '@/ui/message';

export default function CollectionScreen() {
  const isWide = useIsWide();

  if (isWide) {
    return <Message title="Select a plant to see its journal." />;
  }

  return (
    <PlantList
      onSelect={(id) => router.push({ pathname: '/plants/[id]', params: { id } })}
      onAdd={() => router.push('/plants/new')}
    />
  );
}
