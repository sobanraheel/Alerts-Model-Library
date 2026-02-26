import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertType, AlertProps } from '../types';

const alertStyles = {
  [AlertType.SUCCESS]: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-800',
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    accent: 'bg-emerald-500',
  },
  [AlertType.ERROR]: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-800',
    icon: <AlertCircle className="w-5 h-5 text-rose-500" />,
    accent: 'bg-rose-500',
  },
  [AlertType.WARNING]: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-800',
    icon: <AlertTriangle className="w-5 h-5 text-amber-500" />,
    accent: 'bg-amber-500',
  },
  [AlertType.INFO]: {
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-800',
    icon: <Info className="w-5 h-5 text-sky-500" />,
    accent: 'bg-sky-500',
  },
};

export const Alert: React.FC<AlertProps> = ({ type, title, message, onClose }) => {
  const style = alertStyles[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`relative flex items-start gap-4 p-4 rounded-xl border ${style.bg} ${style.border} ${style.text} shadow-sm overflow-hidden`}
    >
      {/* Left Accent Bar */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${style.accent}`} />
      
      <div className="flex-shrink-0 mt-0.5">
        {style.icon}
      </div>

      <div className="flex-1 min-w-0">
        {title && (
          <h3 className="text-sm font-semibold mb-1 tracking-tight">
            {title}
          </h3>
        )}
        <p className="text-sm leading-relaxed opacity-90">
          {message}
        </p>
      </div>

      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 p-1 rounded-lg hover:bg-black/5 transition-colors"
          aria-label="Close alert"
        >
          <X className="w-4 h-4 opacity-50 hover:opacity-100" />
        </button>
      )}
    </motion.div>
  );
};

export const AlertContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      <AnimatePresence mode="popLayout">
        {React.Children.map(children, (child) => (
          <div className="pointer-events-auto">
            {child}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
};
