'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  Building2, 
  User, 
  MessageSquare, 
  Globe, 
  Sparkles, 
  CheckCircle,
  ArrowRight,
  Loader2,
  CalendarCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

type FormTab = 'audit' | 'consultation';

export default function Contact() {
  const [activeTab, setActiveTab] = useState<FormTab>('audit');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    websiteUrl: '',
    serviceRequired: 'SEO',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const servicesList = [
    { value: 'SEO', label: 'Search Engine Optimization (SEO)' },
    { value: 'SMM', label: 'Social Media Marketing' },
    { value: 'ADS', label: 'Paid Advertising (Google/Meta)' },
    { value: 'CONTENT', label: 'Content Marketing' },
    { value: 'DEV', label: 'Website Design & Development' },
    { value: 'EMAIL', label: 'Email Marketing & CRM' },
    { value: 'LEADS', label: 'Lead Generation Funnels' },
    { value: 'AI', label: 'AI Marketing Automation & Bots' },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Enter a valid email address';
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{8,20}$/.test(formData.phone)) {
      tempErrors.phone = 'Enter a valid phone number';
    }

    if (!formData.businessName.trim()) tempErrors.businessName = 'Business name is required';
    
    if (activeTab === 'audit' && !formData.websiteUrl.trim()) {
      tempErrors.websiteUrl = 'Website URL is required for audit';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate submission API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Trigger canvas-confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 2000);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      businessName: '',
      websiteUrl: '',
      serviceRequired: 'SEO',
      message: '',
    });
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-900 text-white dark:bg-[#02050c]">
      {/* Background radial spotlights */}
      <div className="absolute top-10 right-0 w-[500px] h-[500px] bg-gradient-to-br from-brand-purple/10 to-brand-cyan/5 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-brand-blue/10 to-brand-pink/5 rounded-full blur-3xl opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Copy & Details */}
          <div className="lg:col-span-5 flex flex-col justify-center h-full">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 text-brand-purple border border-brand-purple/20 text-xs font-semibold mb-6 uppercase tracking-widest w-fit"
            >
              <Sparkles className="w-4 h-4 text-brand-purple" />
              <span>{"Let's Partner Up"}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6"
            >
              Ready to Grow Your Business?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-base sm:text-lg mb-10 leading-relaxed"
            >
              Stop wasting advertising budget on unoptimized funnels. Secure your free audit or book a custom marketing strategy call with our growth specialists today.
            </motion.p>

            {/* Direct Contact Details */}
            <div className="space-y-6">
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-purple">
                  <Mail className="w-5.5 h-5.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">email inquiries</p>
                  <a href="mailto:growth@zuvoone.com" className="text-base font-bold text-white hover:text-brand-cyan transition-colors">
                    growth@zuvoone.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-cyan">
                  <Phone className="w-5.5 h-5.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">direct call</p>
                  <a href="tel:+18005550199" className="text-base font-bold text-white hover:text-brand-cyan transition-colors">
                    +1 (800) 555-0199
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-emerald">
                  <CalendarCheck className="w-5.5 h-5.5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">operational hours</p>
                  <p className="text-base font-bold text-white">
                    Mon - Fri, 9:00 AM - 6:00 PM EST
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Dynamic Form Box */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card 
                isAnimated={false}
                className="bg-[#0b0f19] border-white/5 p-6 sm:p-10 rounded-[36px] shadow-2xl relative overflow-hidden"
              >
                
                {/* Form Navigation Tabs */}
                <div className="flex rounded-full bg-slate-950/50 p-1 mb-8 border border-white/5">
                  <button
                    type="button"
                    onClick={() => { setActiveTab('audit'); resetForm(); }}
                    className={`flex-1 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                      activeTab === 'audit'
                        ? 'bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Get Free Marketing Audit
                  </button>
                  <button
                    type="button"
                    onClick={() => { setActiveTab('consultation'); resetForm(); }}
                    className={`flex-1 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                      activeTab === 'consultation'
                        ? 'bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Schedule Consultation
                  </button>
                </div>

                {/* Forms display with Transition */}
                <AnimatePresence mode="wait">
                  {!isSuccess ? (
                    <motion.form
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                      noValidate
                    >
                      {/* Name & Email Group */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        
                        {/* Name */}
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            your name *
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500">
                              <User className="w-4.5 h-4.5" />
                            </span>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className={`w-full bg-slate-950/50 border rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-cyan placeholder-slate-600 ${
                                errors.name ? 'border-red-500/60 focus:ring-red-500' : 'border-white/5'
                              }`}
                              placeholder="John Doe"
                            />
                          </div>
                          {errors.name && <p className="text-red-400 text-xs mt-1.5 font-semibold">{errors.name}</p>}
                        </div>

                        {/* Email */}
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            work email *
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500">
                              <Mail className="w-4.5 h-4.5" />
                            </span>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className={`w-full bg-slate-950/50 border rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-cyan placeholder-slate-600 ${
                                errors.email ? 'border-red-500/60 focus:ring-red-500' : 'border-white/5'
                              }`}
                              placeholder="john@company.com"
                            />
                          </div>
                          {errors.email && <p className="text-red-400 text-xs mt-1.5 font-semibold">{errors.email}</p>}
                        </div>

                      </div>

                      {/* Phone & Company Group */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        
                        {/* Phone */}
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            phone number *
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500">
                              <Phone className="w-4.5 h-4.5" />
                            </span>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className={`w-full bg-slate-950/50 border rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-cyan placeholder-slate-600 ${
                                errors.phone ? 'border-red-500/60 focus:ring-red-500' : 'border-white/5'
                              }`}
                              placeholder="+1 (555) 000-0000"
                            />
                          </div>
                          {errors.phone && <p className="text-red-400 text-xs mt-1.5 font-semibold">{errors.phone}</p>}
                        </div>

                        {/* Company Name */}
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            business / company name *
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500">
                              <Building2 className="w-4.5 h-4.5" />
                            </span>
                            <input
                              type="text"
                              name="businessName"
                              value={formData.businessName}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className={`w-full bg-slate-950/50 border rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-cyan placeholder-slate-600 ${
                                errors.businessName ? 'border-red-500/60 focus:ring-red-500' : 'border-white/5'
                              }`}
                              placeholder="My Company LLC"
                            />
                          </div>
                          {errors.businessName && <p className="text-red-400 text-xs mt-1.5 font-semibold">{errors.businessName}</p>}
                        </div>

                      </div>

                      {/* Web URL (Audit Tab Only) */}
                      {activeTab === 'audit' && (
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                            website url *
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500">
                              <Globe className="w-4.5 h-4.5" />
                            </span>
                            <input
                              type="url"
                              name="websiteUrl"
                              value={formData.websiteUrl}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              className={`w-full bg-slate-950/50 border rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-cyan placeholder-slate-600 ${
                                errors.websiteUrl ? 'border-red-500/60 focus:ring-red-500' : 'border-white/5'
                              }`}
                              placeholder="https://mycompany.com"
                            />
                          </div>
                          {errors.websiteUrl && <p className="text-red-400 text-xs mt-1.5 font-semibold">{errors.websiteUrl}</p>}
                        </div>
                      )}

                      {/* Dropdown: Service Required */}
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                          primary service required
                        </label>
                        <select
                          name="serviceRequired"
                          value={formData.serviceRequired}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                          className="w-full bg-slate-950/50 border border-white/5 rounded-2xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-cyan"
                        >
                          {servicesList.map((srv) => (
                            <option key={srv.value} value={srv.value} className="bg-slate-950 text-white">
                              {srv.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Message Textarea */}
                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                          message / custom growth notes (optional)
                        </label>
                        <div className="relative">
                          <span className="absolute top-3.5 left-4 text-slate-500">
                            <MessageSquare className="w-4.5 h-4.5" />
                          </span>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            disabled={isSubmitting}
                            rows={4}
                            className="w-full bg-slate-950/50 border border-white/5 rounded-2xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-cyan placeholder-slate-600 resize-y"
                            placeholder="Tell us about your business goals, target audience, or current bottlenecks..."
                          />
                        </div>
                      </div>

                      {/* Submit button */}
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 group cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Processing Form Request...</span>
                          </>
                        ) : (
                          <>
                            <span>{activeTab === 'audit' ? 'Get Free Marketing Audit' : 'Get Free Consultation'}</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                          </>
                        )}
                      </Button>

                    </motion.form>
                  ) : (
                    /* Success Overlay Card */
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className="text-center py-10 flex flex-col items-center justify-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mb-6 animate-bounce">
                        <CheckCircle className="w-9 h-9 fill-emerald-500/10" />
                      </div>
                      
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight">
                        Form Submitted Successfully!
                      </h3>
                      
                      <p className="text-slate-400 text-sm sm:text-base max-w-md mx-auto mb-8 leading-relaxed">
                        Thank you for reaching out to ZuvoOne! Our growth analysts have received your details and are already reviewing your business parameters. We will contact you within 24 hours.
                      </p>

                      <Button
                        onClick={resetForm}
                        variant="secondary"
                        size="md"
                        className="cursor-pointer"
                      >
                        Submit Another Form
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </Card>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
