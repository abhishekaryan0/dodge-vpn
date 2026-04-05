'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import Link from 'next/link';
import { COUNTRIES } from '@/lib/constants';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        country: '',
        message: '',
        agree: false
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you for contacting us! We will get back to you soon.');
        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            country: '',
            message: '',
            agree: false
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
        setFormData(prev => ({ ...prev, [name]: val }));
    };

    return (
        <section className="relative w-full py-12 sm:py-20 overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-purple-100/30 blur-3xl rounded-full -z-10" />
            <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-purple-50/20 blur-3xl rounded-full -z-10" />

            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center justify-center p-2 bg-[#8000ED1F] rounded-full mb-4"
                    >
                        <Icon icon="solar:pin-list-bold" className="text-[#8000ED] w-6 h-6" />
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl sm:text-5xl font-bold text-black mb-4"
                    >
                        Contact our <span className="text-[#8000ED]">Team</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="max-w-2xl mx-auto text-gray-600 text-sm sm:text-base leading-relaxed"
                    >
                        Got any questions about the product or scaling on our platform? We're here to help.
                        <br className="hidden sm:block" />
                        Chat to our friendly team 24/7 and get onboard in less than 5 minutes
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First name</label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        required
                                        placeholder="First Name"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#8000ED]/20 focus:border-[#8000ED] transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        required
                                        placeholder="Last Name"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#8000ED]/20 focus:border-[#8000ED] transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="example@email.com"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#8000ED]/20 focus:border-[#8000ED] transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="country" className="text-sm font-medium text-gray-700">Country</label>
                                <select
                                    id="country"
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#8000ED]/20 focus:border-[#8000ED] transition-all bg-white appearance-none"
                                >
                                    <option value="" disabled>Select your country</option>
                                    {COUNTRIES.map(country => (
                                        <option key={country} value={country}>{country}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    placeholder="Enter your message"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#8000ED]/20 focus:border-[#8000ED] transition-all resize-none"
                                />
                            </div>

                            <div className="flex items-start gap-3">
                                <input
                                    type="checkbox"
                                    id="agree"
                                    name="agree"
                                    checked={formData.agree}
                                    onChange={handleChange}
                                    required
                                    className="mt-1 w-4 h-4 text-[#8000ED] border-gray-200 rounded focus:ring-[#8000ED]"
                                />
                                <label htmlFor="agree" className="text-sm text-gray-600 leading-snug">
                                    By submitting, you agree to our <Link href="#" className="text-[#8000ED] hover:underline">Terms of Service</Link> & <Link href="#" className="text-[#8000ED] hover:underline">Privacy Policy</Link>
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="w-full sm:w-auto px-10 py-4 bg-[#8000ED] text-white font-bold rounded-lg hover:bg-[#6b00c7] transition-all shadow-lg hover:shadow-[#8000ED]/20 transform hover:-translate-y-1"
                            >
                                Send Message
                            </button>
                        </form>
                    </motion.div>

                    {/* Right: Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-5 flex flex-col gap-10"
                    >
                        <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-black mb-6">Follow Us on</h3>
                            <div className="space-y-4">
                                <Link href="#" className="flex items-center gap-3 text-gray-700 hover:text-[#8000ED] transition-colors group">
                                    <Icon icon="uil:linkedin" className="w-6 h-6 text-[#0A66C2]" />
                                    <span className="font-medium">Linkedin</span>
                                    <Icon icon="lucide:arrow-up-right" className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                                <Link href="#" className="flex items-center gap-3 text-gray-700 hover:text-[#8000ED] transition-colors group">
                                    <Icon icon="ant-design:behance-outlined" className="w-6 h-6 text-[#053EFF]" />
                                    <span className="font-medium">Behance</span>
                                    <Icon icon="lucide:arrow-up-right" className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                                <Link href="#" className="flex items-center gap-3 text-gray-700 hover:text-[#8000ED] transition-colors group">
                                    <Icon icon="simple-icons:dribbble" className="w-6 h-6 text-[#EA4C89]" />
                                    <span className="font-medium">Dribbble</span>
                                    <Icon icon="lucide:arrow-up-right" className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                            </div>
                        </div>

                        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#8000ED]/5 to-transparent border border-[#8000ED]/10">
                            <h3 className="text-xl sm:text-2xl font-bold text-black mb-4">Email Us</h3>
                            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                                Feel free to reach out to us via email for any inquiries or support.
                            </p>
                            <Link href="mailto:support@dodgevpn.com" className="flex items-center gap-4 group">
                                <div className="p-3 bg-white rounded-lg shadow-sm group-hover:bg-[#8000ED] transition-colors">
                                    <Icon icon="material-symbols:mail-outline" className="w-6 h-6 text-[#8000ED] group-hover:text-white" />
                                </div>
                                <span className="text-lg font-semibold text-black group-hover:text-[#8000ED] transition-colors">
                                    support@dodgevpn.com
                                </span>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
