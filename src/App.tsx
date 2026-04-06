import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, CheckCircle2, AlertCircle, AlertTriangle, Info, Plus, Trash2 } from 'lucide-react';
import { Alert, AlertContainer } from './components/Alert';
import { AlertType, AlertProps } from './types';

interface AlertItem extends AlertProps {
  id: string;
}

export default function App() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  const addAlert = useCallback((type: AlertType, title: string, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setAlerts((prev) => [...prev, { id, type, title, message }]);

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      removeAlert(id);
    }, 5000);
  }, []);

  const removeAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setAlerts([]);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-emerald-100">
      {/* Navigation / Header */}
      <header className="sticky top-0 z-40 w-full border-b border-stone-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
              <Bell className="w-5 h-5" />
            </div>
            <span className="font-semibold tracking-tight text-lg">Alert System</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={clearAll}
              className="text-sm font-medium text-stone-500 hover:text-rose-600 transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Hero Section */}
          <section className="text-center space-y-4">
            <h1 className="text-5xl font-bold tracking-tight text-stone-900 sm:text-6xl">
              Alerts <span className="text-emerald-600">Model</span>
            </h1>
            <p className="text-lg text-stone-500 max-w-2xl mx-auto leading-relaxed">
              A robust, accessible, and beautifully designed alert system for your React applications. 
              Built with Tailwind CSS, Framer Motion, and Lucide Icons.
            </p>
          </section>

          {/* Interactive Playground */}
          <section className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Plus className="w-5 h-5 text-emerald-600" />
                  Trigger Alerts
                </h2>
                <div className="grid grid-cols-1 gap-3">
                  <button
                    onClick={() => addAlert(AlertType.SUCCESS, 'Success!', 'Your changes have been saved successfully.')}
                    className="flex items-center justify-between p-4 rounded-xl border border-emerald-100 bg-emerald-50/50 hover:bg-emerald-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span className="font-medium text-emerald-900">Success Alert</span>
                    </div>
                    <Plus className="w-4 h-4 text-emerald-400 group-hover:text-emerald-600 transition-colors" />
                  </button>

                  <button
                    onClick={() => addAlert(AlertType.ERROR, 'Error Occurred', 'There was a problem processing your request.')}
                    className="flex items-center justify-between p-4 rounded-xl border border-rose-100 bg-rose-50/50 hover:bg-rose-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-rose-600" />
                      <span className="font-medium text-rose-900">Error Alert</span>
                    </div>
                    <Plus className="w-4 h-4 text-rose-400 group-hover:text-rose-600 transition-colors" />
                  </button>

                  <button
                    onClick={() => addAlert(AlertType.WARNING, 'Warning', 'Your subscription is about to expire in 3 days.')}
                    className="flex items-center justify-between p-4 rounded-xl border border-amber-100 bg-amber-50/50 hover:bg-amber-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-600" />
                      <span className="font-medium text-amber-900">Warning Alert</span>
                    </div>
                    <Plus className="w-4 h-4 text-amber-400 group-hover:text-amber-600 transition-colors" />
                  </button>

                  <button
                    onClick={() => addAlert(AlertType.INFO, 'Information', 'A new version of the software is available for download.')}
                    className="flex items-center justify-between p-4 rounded-xl border border-sky-100 bg-sky-50/50 hover:bg-sky-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Info className="w-5 h-5 text-sky-600" />
                      <span className="font-medium text-sky-900">Info Alert</span>
                    </div>
                    <Plus className="w-4 h-4 text-sky-400 group-hover:text-sky-600 transition-colors" />
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Info className="w-5 h-5 text-emerald-600" />
                  Static Examples
                </h2>
                <div className="space-y-4">
                  <Alert 
                    type={AlertType.SUCCESS} 
                    title="System Online" 
                    message="All services are running smoothly." 
                  />
                  <Alert 
                    type={AlertType.INFO} 
                    title="Maintenance" 
                    message="Scheduled maintenance tomorrow at 2:00 AM UTC." 
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Documentation Section */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { title: 'Responsive', desc: 'Works perfectly on mobile and desktop devices.' },
                { title: 'Animated', desc: 'Smooth entry and exit animations using Framer Motion.' },
                { title: 'Accessible', desc: 'Proper ARIA labels and semantic HTML structure.' },
                { title: 'Customizable', desc: 'Easy to theme with Tailwind utility classes.' },
                { title: 'Auto-dismiss', desc: 'Alerts can be set to disappear after a duration.' },
                { title: 'Type-safe', desc: 'Fully written in TypeScript with strict interfaces.' },
              ].map((feat, i) => (
                <div key={i} className="p-6 rounded-2xl border border-stone-200 bg-white shadow-sm">
                  <h3 className="font-semibold mb-2">{feat.title}</h3>
                  <p className="text-sm text-stone-500 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </motion.div>
      </main>

      {/* Global Alert Container */}
      <AlertContainer>
        {alerts.map((alert) => (
          <Alert
            key={alert.id}
            {...alert}
            onClose={() => removeAlert(alert.id)}
          />
        ))}
      </AlertContainer>

      {/* Footer */}
      <footer className="border-t border-stone-200 py-12 mt-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center text-stone-400 text-sm">
          <p>© 2026 Alerts Model Library. Built with React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
