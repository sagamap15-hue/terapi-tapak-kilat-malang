import {useEffect, useState} from 'react';
import {
  doc,
  getDoc,
  increment,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {db, handleFirestoreError, OperationType} from '../firebase';

const VIEW_DOC_PATH = 'stats/views';
const SESSION_KEY = 'tapak_kilat_viewed_session_v1';

/**
 * Hook untuk membaca dan menambah jumlah pengunjung website secara real-time.
 * Menggunakan sessionStorage agar refresh berulang dalam satu sesi tidak
 * menggandakan angka pengunjung.
 */
export function useViewerCount(): number | null {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const viewRef = doc(db, 'stats', 'views');

    // Pantau perubahan angka secara langsung
    const unsubscribe = onSnapshot(
      viewRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          if (typeof data.count === 'number' && Number.isFinite(data.count)) {
            setCount(data.count);
          }
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.GET, VIEW_DOC_PATH);
        } catch {
          // Biarkan halaman tetap berjalan mulus tanpa memutus tampilan utama
        }
      }
    );

    // Tambah +1 sekali per sesi browser
    const alreadyCounted = (() => {
      try {
        return window.sessionStorage.getItem(SESSION_KEY) === '1';
      } catch {
        return false;
      }
    })();

    if (!alreadyCounted) {
      const recordView = async () => {
        try {
          const snap = await getDoc(viewRef);
          if (snap.exists()) {
            await updateDoc(viewRef, {
              count: increment(1),
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(viewRef, {
              count: 1,
              updatedAt: serverTimestamp(),
            });
          }
          try {
            window.sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // Abaikan jika sessionStorage tidak tersedia
          }
        } catch (error) {
          try {
            handleFirestoreError(error, OperationType.WRITE, VIEW_DOC_PATH);
          } catch {
            // Biarkan halaman tetap tampil jika penulisan gagal sementara
          }
        }
      };

      void recordView();
    }

    return unsubscribe;
  }, []);

  return count;
}
