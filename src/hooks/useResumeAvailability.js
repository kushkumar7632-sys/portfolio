import { useEffect, useState } from 'react';

/**
 * Checks whether a real PDF file exists at the configured public path.
 * Verifies Content-Type so static SPA HTML fallbacks are not mistaken for a PDF.
 */
export function useResumeAvailability(filePath) {
  const [status, setStatus] = useState('checking'); // 'checking' | 'available' | 'missing'

  useEffect(() => {
    if (!filePath) {
      setStatus('missing');
      return;
    }

    const controller = new AbortController();

    async function checkResume() {
      try {
        const res = await fetch(filePath, {
          method: 'HEAD',
          signal: controller.signal,
        });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.toLowerCase().includes('application/pdf')) {
          setStatus('available');
        } else {
          setStatus('missing');
        }
      } catch {
        if (!controller.signal.aborted) {
          setStatus('missing');
        }
      }
    }

    checkResume();
    return () => controller.abort();
  }, [filePath]);

  return status;
}
