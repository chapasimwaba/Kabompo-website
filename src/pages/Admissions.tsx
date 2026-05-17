import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Download, 
  User, 
  Mail, 
  Phone, 
  Home, 
  FileText,
  Calendar,
  ClipboardCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Admissions = () => {
  const [step, setStep] = useState(1);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const steps = [
    { id: 1, title: 'Personal Info', icon: User },
    { id: 2, title: 'Education', icon: ClipboardCheck },
    { id: 3, title: 'Guardians', icon: Home },
    { id: 4, title: 'Documents', icon: FileText },
  ];

  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div id="admissions-page" className="pt-20">
      {/* Header */}
      <section className="bg-primary pt-16 pb-32 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Join Our Community</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Start your journey toward academic excellence and leadership today.</p>
        </div>
      </section>

      {/* Application Form & Content */}
      <section className="-mt-16 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Process Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-primary mb-6">Admission Process</h3>
              <div className="space-y-8">
                {[
                  { step: '01', title: 'Online Inquiry', desc: 'Fill out the initial application form right here.' },
                  { step: '02', title: 'Document Submission', desc: 'Upload previous results and birth certificate.' },
                  { step: '03', title: 'Interview & Assessment', desc: 'Selected candidates are called for an interview.' },
                  { step: '04', title: 'Offer Acceptance', desc: 'Secure your place by paying the admission fee.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="text-secondary font-display font-bold text-2xl">{item.step}</div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 pt-8 border-t border-gray-100">
                <a href="#" className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-primary hover:text-white transition-all group">
                  <div className="flex items-center">
                    <Download size={20} className="mr-3 text-secondary" />
                    <span className="font-bold text-sm">Download Prospectus</span>
                  </div>
                  <ArrowRight size={18} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            <div className="bg-secondary p-8 rounded-3xl shadow-xl text-primary">
              <h3 className="text-xl font-bold mb-4">Need Help?</h3>
              <p className="text-sm font-medium mb-6 opacity-80">Our admissions office is ready to assist you through the process.</p>
              <div className="space-y-4">
                <div className="flex items-center text-sm font-bold">
                  <Phone size={18} className="mr-3" /> +260 977 123456
                </div>
                <div className="flex items-center text-sm font-bold">
                  <Mail size={18} className="mr-3" /> admissions@kabompo.edu.zm
                </div>
              </div>
            </div>
          </div>

          {/* Right: Multi-step Form */}
          <div className="lg:col-span-2">
            {!formSubmitted ? (
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100">
                {/* Step Indicators */}
                <div className="flex justify-between mb-12">
                  {steps.map((s) => (
                    <div key={s.id} className="flex flex-col items-center relative flex-1">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 transition-colors ${step >= s.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400 font-bold'}`}>
                        {step > s.id ? <CheckCircle2 size={24} /> : <s.icon size={20} />}
                      </div>
                      <span className={`text-[10px] mt-2 font-bold uppercase tracking-wider ${step >= s.id ? 'text-primary' : 'text-gray-400'}`}>
                        {s.title}
                      </span>
                      {s.id !== 4 && (
                        <div className={`absolute top-5 left-1/2 w-full h-[2px] -z-0 ${step > s.id ? 'bg-primary' : 'bg-gray-100'}`}></div>
                      )}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <h4 className="text-xl font-bold text-primary border-b pb-4">Personal Information</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">First Name</label>
                            <input type="text" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" placeholder="Enter first name" required />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Last Name</label>
                            <input type="text" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" placeholder="Enter last name" required />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Date of Birth</label>
                            <input type="date" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" required />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Gender</label>
                            <select className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" required>
                              <option value="">Select Gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <h4 className="text-xl font-bold text-primary border-b pb-4">Educational Background</h4>
                        <div className="space-y-6">
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Previous School Name</label>
                            <input type="text" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" placeholder="Name of previous school" required />
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-sm font-bold text-gray-700">Grade Applying For</label>
                              <select className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" required>
                                <option value="">Select Grade</option>
                                <option value="8">Grade 8</option>
                                <option value="10">Grade 10</option>
                              </select>
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-bold text-gray-700">Last Year's Result (Average)</label>
                              <input type="text" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" placeholder="e.g. 75%" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <h4 className="text-xl font-bold text-primary border-b pb-4">Guardian Details</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Guardian Full Name</label>
                            <input type="text" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" placeholder="Full name" required />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Relationship</label>
                            <input type="text" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" placeholder="e.g. Father, Mother, Uncle" required />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Phone Number</label>
                            <input type="tel" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" placeholder="Guardian contact number" required />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Email Address</label>
                            <input type="email" className="w-full p-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-primary transition-all" placeholder="email@example.com" />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <h4 className="text-xl font-bold text-primary border-b pb-4">Final Submission</h4>
                        <p className="text-gray-500 text-sm">Please review all information before submitting. You will be redirected to upload official documents on the next page.</p>
                        <div className="bg-primary/5 p-6 rounded-2xl border-l-4 border-primary">
                          <div className="flex items-start">
                            <Calendar className="text-primary mt-1 mr-4 shrink-0" size={24} />
                            <div>
                              <h5 className="font-bold text-primary mb-1">Interview Window</h5>
                              <p className="text-sm text-gray-600">The next assessment window is scheduled for July 15th - July 20th. You will be contacted via email with your specific date.</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex justify-between pt-8 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={step === 1}
                      className="flex items-center px-6 py-3 rounded-2xl font-bold text-primary hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    >
                      <ArrowLeft size={18} className="mr-2" /> Back
                    </button>
                    {step < 4 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="btn-primary flex items-center"
                      >
                        Continue <ArrowRight size={18} className="ml-2" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="bg-accent text-white px-10 py-3 rounded-2xl font-bold hover:bg-opacity-90 transition-all flex items-center"
                      >
                        Submit Application <CheckCircle2 size={18} className="ml-2" />
                      </button>
                    )}
                  </div>
                </form>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-16 rounded-3xl shadow-2xl border border-gray-100 text-center"
              >
                <div className="w-24 h-24 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 size={64} />
                </div>
                <h2 className="text-3xl font-display font-bold text-primary mb-4">Application Received!</h2>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Thank you for applying to Kabompo Boarding. Your application reference is <span className="font-bold text-primary">KBBS-2024-00129</span>. A confirmation email has been sent to your guardian.
                </p>
                <div className="space-y-4">
                  <button onClick={() => setFormSubmitted(false)} className="btn-primary">
                    Apply for another student
                  </button>
                  <div className="pt-4">
                    <Link to="/" className="text-sm font-bold text-gray-400 hover:text-primary transition-colors">Return to Homepage</Link>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold text-primary text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: 'What are the admission requirements for Grade 8?', a: 'Candidates must have successfully completed Grade 7 and passed the national composite examinations with at least a merit.' },
              { q: 'Is there an age limit for new admissions?', a: 'Generally, for Grade 8, students should be between 13-15 years old. For Grade 10, between 15-17 years old.' },
              { q: 'What items are required for the boarding facilities?', a: 'Upon admission, you will receive a comprehensive list including bedding, uniform specifications, and personal hygiene items.' },
              { q: 'Do you offer scholarships or financial aid?', a: 'We offer performance-based bursaries for excellence in academics and sports. Inquire with the bursar\'s office for details.' },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm">
                <h4 className="font-bold text-primary mb-3">{faq.q}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
