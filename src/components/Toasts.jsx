import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';

export default function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="toasts">
      <AnimatePresence>
        {toasts.map((toast) => <motion.div key={toast.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 20 }}>{toast.message}</motion.div>)}
      </AnimatePresence>
    </div>
  );
}
