
import React, { useState, useCallback, useMemo } from 'react';
import type { FormData, FormErrors } from './types';
import { AffidavitType } from './types';

// --- HELPER ICONS (as components) ---

const CheckCircleIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UserIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
);

const DocumentIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
);

// --- FORM STEP COMPONENTS ---

interface StepProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  errors: FormErrors;
}

const Step1: React.FC<StepProps> = ({ formData, setFormData, errors }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800">Your Details</h2>
      <p className="text-slate-500">Please provide your personal information as it should appear on the legal document.</p>
      <div className="space-y-4">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">Full Legal Name</label>
          <input type="text" name="fullName" id="fullName" value={formData.fullName} onChange={handleChange} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.fullName ? 'border-red-500' : 'border-slate-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`} />
          {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
          <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.email ? 'border-red-500' : 'border-slate-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`} />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="mobileNumber" className="block text-sm font-medium text-slate-700">Mobile Number</label>
          <input type="tel" name="mobileNumber" id="mobileNumber" value={formData.mobileNumber} onChange={handleChange} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.mobileNumber ? 'border-red-500' : 'border-slate-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`} />
          {errors.mobileNumber && <p className="mt-1 text-sm text-red-600">{errors.mobileNumber}</p>}
        </div>
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-slate-700">Current Address</label>
          <textarea name="address" id="address" rows={3} value={formData.address} onChange={handleChange} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.address ? 'border-red-500' : 'border-slate-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`}></textarea>
          {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
        </div>
      </div>
    </div>
  );
};

const Step2: React.FC<StepProps> = ({ formData, setFormData, errors }) => {
    const handleRadioChange = (type: AffidavitType) => {
        setFormData(prev => ({ ...prev, affidavitType: type }));
    };

    const handleDeclarationChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, declaration: e.target.value }));
    };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800">Affidavit Content</h2>
      <p className="text-slate-500">Select the type of affidavit and provide the detailed declaration.</p>
      
      <div>
        <label className="block text-sm font-medium text-slate-700">Affidavit Type</label>
        <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {Object.values(AffidavitType).map((type) => (
            <div key={type} onClick={() => handleRadioChange(type)} className={`relative flex cursor-pointer rounded-lg border bg-white p-4 shadow-sm focus:outline-none ${formData.affidavitType === type ? 'border-indigo-500 ring-2 ring-indigo-500' : 'border-gray-300'}`}>
              <div className="flex flex-1">
                <div className="flex flex-col">
                  <span className="block text-sm font-medium text-slate-900">{type}</span>
                </div>
              </div>
              {formData.affidavitType === type && (
                <CheckCircleIcon className="h-5 w-5 text-indigo-600" />
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <label htmlFor="declaration" className="block text-sm font-medium text-slate-700">Detailed Declaration / Purpose</label>
        <textarea name="declaration" id="declaration" rows={6} value={formData.declaration} onChange={handleDeclarationChange} className={`mt-1 block w-full px-3 py-2 bg-white border ${errors.declaration ? 'border-red-500' : 'border-slate-300'} rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm`} placeholder="I, [Your Name], solemnly swear and declare..."></textarea>
        {errors.declaration && <p className="mt-1 text-sm text-red-600">{errors.declaration}</p>}
      </div>
    </div>
  );
};

const Step3: React.FC<StepProps> = ({ formData }) => {
    const { fullName, address, affidavitType, declaration } = formData;
    const affidavitText = `AFFIDAVIT OF ${affidavitType.toUpperCase()}\n\nI, ${fullName || '[Full Name]'}, residing at ${address || '[Address]'}, do hereby solemnly affirm and declare as under:\n\n1. That I am the deponent herein and a citizen of this country.\n\n2. That the purpose of this affidavit is for ${affidavitType}.\n\n3. That the following statements are true to the best of my knowledge and belief:\n\n${declaration || '[Your detailed declaration here...]'}\n\nDEPONENT\n\nVERIFICATION:\nVerified at [City, State] on this [Date] day of [Month], [Year], that the contents of the above affidavit are true and correct to the best of my knowledge and belief and nothing has been concealed therefrom.\n\nDEPONENT`;

    const handleDownload = () => {
        const blob = new Blob([affidavitText], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Affidavit_${formData.fullName.replace(/\s/g, '_')}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        console.log("Simulated download complete.");
    };

    const handleESign = () => {
        console.log("Placeholder for eSign Integration. Data:", formData);
        alert("This is a placeholder for a real eSign/Notarize service.");
    };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800">Preview & Confirm</h2>
      <p className="text-slate-500">Please review the generated affidavit draft. You can go back to make changes.</p>
      <div className="p-6 border border-slate-200 rounded-lg bg-slate-50 shadow-inner">
        <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
            {affidavitText}
        </pre>
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        <button onClick={handleESign} className="w-full justify-center inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
            Proceed to eSign/Notarize
        </button>
        <button onClick={handleDownload} className="w-full justify-center inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
            Download Final Draft
        </button>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

export default function App() {
  const [currentStep, setCurrentStep] = useState(0); // 0 for hero, 1-3 for form steps
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    mobileNumber: '',
    address: '',
    affidavitType: AffidavitType.GENERAL,
    declaration: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateStep = useCallback(() => {
    const newErrors: FormErrors = {};
    if (currentStep === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required.';
      if (!formData.email.trim()) {
        newErrors.email = 'Email is required.';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email address is invalid.';
      }
      if (!formData.mobileNumber.trim()) newErrors.mobileNumber = 'Mobile number is required.';
      if (!formData.address.trim()) newErrors.address = 'Address is required.';
    } else if (currentStep === 2) {
      if (!formData.declaration.trim()) newErrors.declaration = 'Declaration content is required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [currentStep, formData]);

  const handleNextStep = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };
  
  const startForm = () => {
    setCurrentStep(1);
    window.scrollTo({ top: document.getElementById('affidavit-form')?.offsetTop, behavior: 'smooth' });
  };
  
  const steps = useMemo(() => [
    { number: 1, name: 'User Details', icon: UserIcon },
    { number: 2, name: 'Affidavit Content', icon: DocumentIcon },
    { number: 3, name: 'Preview & Confirm', icon: CheckCircleIcon }
  ], []);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <a href="#" className="text-2xl font-bold text-indigo-600">AffidavitPro</a>
            </div>
            <div className="hidden sm:block">
              <button onClick={startForm} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        {currentStep === 0 && (
          <div className="relative pt-16 pb-20 px-4 sm:px-6 lg:pt-24 lg:pb-28 lg:px-8 text-center animate-fade-in">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
                Create Legal Affidavits Online.
              </h1>
              <h2 className="mt-3 text-4xl tracking-tight font-extrabold text-indigo-600 sm:text-5xl md:text-6xl">
                Zero Office Visits.
              </h2>
              <p className="mt-5 max-w-2xl mx-auto text-xl text-slate-500">
                A simple, secure, and fast way to generate legally valid affidavits from the comfort of your home.
              </p>
              <div className="mt-8">
                <button onClick={startForm} className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105">
                  Start My Affidavit
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Multi-Step Form */}
        {currentStep > 0 && (
          <div id="affidavit-form" className="py-12 sm:py-16 animate-fade-in">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Progress Bar */}
              <nav aria-label="Progress">
                <ol role="list" className="flex items-center">
                  {steps.map((step, stepIdx) => (
                    <li key={step.name} className={`relative ${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''}`}>
                      {step.number < currentStep ? (
                        <>
                          <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="h-0.5 w-full bg-indigo-600" />
                          </div>
                          <a href="#" onClick={(e) => { e.preventDefault(); setCurrentStep(step.number); }} className="relative w-8 h-8 flex items-center justify-center bg-indigo-600 rounded-full hover:bg-indigo-900">
                            <CheckCircleIcon className="w-5 h-5 text-white" />
                            <span className="sr-only">{step.name}</span>
                          </a>
                        </>
                      ) : step.number === currentStep ? (
                        <>
                          <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="h-0.5 w-full bg-slate-200" />
                          </div>
                          <a href="#" className="relative w-8 h-8 flex items-center justify-center bg-white border-2 border-indigo-600 rounded-full" aria-current="step">
                            <span className="h-2.5 w-2.5 bg-indigo-600 rounded-full" aria-hidden="true" />
                            <span className="sr-only">{step.name}</span>
                          </a>
                        </>
                      ) : (
                        <>
                          <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="h-0.5 w-full bg-slate-200" />
                          </div>
                          <div className="relative w-8 h-8 flex items-center justify-center bg-white border-2 border-slate-300 rounded-full">
                             <span className="sr-only">{step.name}</span>
                          </div>
                        </>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-10 bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                {currentStep === 1 && <Step1 formData={formData} setFormData={setFormData} errors={errors} />}
                {currentStep === 2 && <Step2 formData={formData} setFormData={setFormData} errors={errors} />}
                {currentStep === 3 && <Step3 formData={formData} setFormData={setFormData} errors={errors} />}

                {/* Navigation */}
                <div className="mt-8 pt-5 border-t border-slate-200">
                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      disabled={currentStep === 1}
                      className="inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    {currentStep < 3 && (
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="ml-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                          Next
                        </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} AffidavitPro. All rights reserved.</p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-slate-700">Terms of Service</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-slate-700">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
