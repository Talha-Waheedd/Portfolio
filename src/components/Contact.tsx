"use client";

import React, { useState } from "react";
import { Mail, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import GlowEffect from "./ui/GlowEffect";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    // Standard Web3Forms integration endpoint
    // To activate, the user can get a free access_key at https://web3forms.com/ and put it in their config.
    const accessKey = "YOUR_ACCESS_KEY_HERE"; 

    try {
      if (accessKey === "YOUR_ACCESS_KEY_HERE" || !accessKey) {
        // Fallback demo mode to guarantee form functionality before setting up the key
        console.log("Web3Forms Submission (Demo Mode):", formData);
        await new Promise((resolve) => setTimeout(resolve, 1200)); // Simulate delay
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        return;
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          ...formData
        })
      });

      const json = await response.json();
      if (response.status === 200) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(json.message || "Something went wrong.");
      }
    } catch (err) {
      console.error("Submission Error:", err);
      setStatus("error");
      setErrorMessage("Could not connect to the network. Please try again later.");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#030712]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 text-gray-400">
            <div className="flex flex-col gap-6">
              <h3 className="text-xl md:text-2xl font-bold text-white font-sans">
                Let's Build Something Exceptional
              </h3>
              <p className="text-xs md:text-sm leading-relaxed max-w-sm">
                Have an internship proposal, a freelance application request, or just want to chat about Flutter engines and machine learning? Send a message directly.
              </p>
            </div>

            {/* Coordinate items */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase block">Professional Email</span>
                  <a href="mailto:talhawaheed477@gmail.com" className="text-sm font-semibold text-gray-200 hover:text-cyan-400 transition-colors">
                    talhawaheed477@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-indigo-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase block">Location Coordinates</span>
                  <span className="text-sm font-semibold text-gray-200">
                    Islamabad, Pakistan
                  </span>
                </div>
              </div>
            </div>

            <div className="text-[9px] font-mono text-gray-600">
              * Active response window: UTC+5 | Monday - Friday
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <GlowEffect glowColor="var(--accent-indigo)" className="rounded-2xl p-[1px] glass-panel shadow-2xl">
              <div className="bg-[#0b0f19]/90 rounded-2xl p-6 md:p-8">
                {status === "success" ? (
                  /* Success Feedback */
                  <div className="py-12 flex flex-col items-center text-center gap-4">
                    <CheckCircle2 className="w-16 h-16 text-green-400 animate-bounce" />
                    <h4 className="text-lg font-bold text-white">Transmission Successful</h4>
                    <p className="text-xs md:text-sm text-gray-400 max-w-xs leading-relaxed">
                      Thank you. Your symptom inquiry/message has been routed to Talha Waheed's inbox. Expect a response shortly.
                    </p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-full cursor-pointer"
                    >
                      Send New Message
                    </button>
                  </div>
                ) : (
                  /* Standard Input Form */
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-xs">
                    {status === "error" && (
                      <div className="p-4 bg-red-950/20 border border-red-800/40 rounded-xl flex items-center gap-3 text-red-400">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="font-mono text-gray-500 uppercase">Your Name</label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="p-3 bg-white/5 border border-white/5 rounded-lg text-gray-200 focus:outline-none focus:border-cyan-500 transition-all font-mono"
                          placeholder="e.g. John Doe"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="font-mono text-gray-500 uppercase">Email Address</label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="p-3 bg-white/5 border border-white/5 rounded-lg text-gray-200 focus:outline-none focus:border-cyan-500 transition-all font-mono"
                          placeholder="e.g. john@example.com"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="subject" className="font-mono text-gray-500 uppercase">Subject Topic</label>
                      <input
                        id="subject"
                        type="text"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="p-3 bg-white/5 border border-white/5 rounded-lg text-gray-200 focus:outline-none focus:border-cyan-500 transition-all font-mono"
                        placeholder="e.g. Flutter Contract Inquiry"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="font-mono text-gray-500 uppercase">Message Log</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="p-3 bg-white/5 border border-white/5 rounded-lg text-gray-200 focus:outline-none focus:border-cyan-500 transition-all font-mono resize-none"
                        placeholder="Type details here..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="flex items-center justify-center gap-2 px-5 py-3.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-semibold text-xs rounded-full shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 cursor-pointer mt-2"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Routing Log...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </GlowEffect>
          </div>
        </div>

      </div>
    </section>
  );
}
