import { useRef, useState } from 'react';

/** Runs a save once at a time. After a failure the form can try again with the same input. */
export function useSave(save: () => Promise<void>) {
  const [status, setStatus] = useState<'idle' | 'saving' | 'failed'>('idle');
  // State updates too late to stop the second tap of a quick double tap.
  const busy = useRef(false);

  const run = async () => {
    if (busy.current) return;
    busy.current = true;
    setStatus('saving');
    try {
      await save();
      // Stays busy: the form is closing, and another tap must not save again.
    } catch (error) {
      console.warn('Save failed', error);
      busy.current = false;
      setStatus('failed');
    }
  };

  return { saving: status === 'saving', failed: status === 'failed', run };
}
