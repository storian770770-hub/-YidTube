
import React, { useState } from 'react';
import { Mail, Phone, ShieldCheck, Video as VideoIcon } from 'lucide-react';
import { User } from '../types';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [method, setMethod] = useState<'email' | 'phone'>('phone');
  const [value, setValue] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      onLogin({
        id: Math.random().toString(36).substr(2, 9),
        name: name || 'יהודי יקר',
        contact: value,
        authMethod: method
      });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center p-6 text-right">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/parchment.png')] opacity-20 pointer-events-none" />
      
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-blue-50 p-8 relative z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-600 p-4 rounded-2xl shadow-lg mb-4">
            <VideoIcon className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-black text-blue-700">YidTube</h1>
          <p className="text-gray-500 mt-2 font-medium">עולם של תוכן כשר ומסונן</p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => setMethod('phone')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${method === 'phone' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500'}`}
              >
                טלפון נייד
              </button>
              <button
                type="button"
                onClick={() => setMethod('email')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${method === 'email' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500'}`}
              >
                דואר אלקטרוני
              </button>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">שם מלא</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="הכנס את שמך"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-right"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                {method === 'phone' ? 'מספר טלפון' : 'כתובת אימייל'}
              </label>
              <div className="relative">
                <input
                  required
                  type={method === 'phone' ? 'tel' : 'email'}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder={method === 'phone' ? '050-0000000' : 'your@email.com'}
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-right"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  {method === 'phone' ? <Phone size={20} /> : <Mail size={20} />}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
            >
              המשך להרשמה
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in slide-in-from-left-4">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <ShieldCheck className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-xl font-bold">אימות חשבון</h2>
              <p className="text-gray-500 text-sm mt-1">שלחנו קוד אימות ל{method === 'phone' ? 'נייד' : 'אימייל'} שלך</p>
            </div>

            <div className="flex justify-between gap-2 dir-ltr">
              {[1, 2, 3, 4].map((i) => (
                <input
                  key={i}
                  required
                  type="text"
                  maxLength={1}
                  className="w-14 h-14 text-center text-2xl font-bold border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-0 outline-none"
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-green-100 transition-all"
            >
              כניסה לאפליקציה
            </button>
            
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full text-gray-400 text-sm font-bold hover:text-blue-600"
            >
              חזור לעריכת פרטים
            </button>
          </form>
        )}

        <p className="mt-8 text-center text-xs text-gray-400 leading-relaxed px-4">
          בלחיצה על כניסה הנך מאשר את תנאי השימוש. <br /> התוכן באפליקציה מפוקח ומסונן לשמירה על רוח ישראל סבא.
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
