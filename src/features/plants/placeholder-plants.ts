/** Stand-ins until plants come from the database. Remove with the first real collection query. */
export const placeholderPlants = [
  { id: 'placeholder-1', name: 'Placeholder plant 1' },
  { id: 'placeholder-2', name: 'Placeholder plant 2' },
];

export function placeholderName(id: string) {
  return placeholderPlants.find((plant) => plant.id === id)?.name ?? 'Unknown plant';
}
