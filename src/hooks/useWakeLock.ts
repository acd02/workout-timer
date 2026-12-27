import { useEffect } from 'react'

/**
 * Keeps the screen awake while `active` is true. The browser releases the lock
 * whenever the page is hidden, so it is re-acquired when the page becomes visible.
 */
export function useWakeLock(active: boolean) {
  useEffect(
    function holdWakeLock() {
      if (!active || !('wakeLock' in navigator)) return

      let sentinel: WakeLockSentinel | null = null
      let isRequesting = false
      let isCancelled = false

      const request = async () => {
        if (document.visibilityState !== 'visible') return
        if (isRequesting || (sentinel && !sentinel.released)) return

        isRequesting = true
        try {
          const lock = await navigator.wakeLock.request('screen')
          // Cleanup ran while the request was pending: don't leak the lock
          if (isCancelled) lock.release()
          else sentinel = lock
        } catch (err) {
          console.error('Could not acquire wake lock', err)
        } finally {
          isRequesting = false
        }
      }

      const handleVisibilityChange = () => request()

      request()
      document.addEventListener('visibilitychange', handleVisibilityChange)

      return () => {
        isCancelled = true
        document.removeEventListener('visibilitychange', handleVisibilityChange)
        sentinel?.release()
      }
    },
    [active]
  )
}
