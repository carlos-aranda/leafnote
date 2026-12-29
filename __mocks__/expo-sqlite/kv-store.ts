// Jest picks this up automatically. Settings are kept in memory, separately for each test file.
const values = new Map<string, string>();

const storage = {
  getItemSync: (key: string) => values.get(key) ?? null,
  setItemSync: (key: string, value: string) => void values.set(key, value),
};

export default storage;
