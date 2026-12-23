"use client";
import React, { useState } from "react";
import { CheckCircle, Send } from "lucide-react";
import Card from "@/components/Card";
import Button from "@/components/Button";
import { sendEnquiry } from "@/lib/sendEnquiry";

const services = [
    "Sewage Treatment Plant (STP)",
    "Effluent Treatment Plant (ETP)",
    "Water Treatment Plant (WTP)",
    "Water Purifiers",
    "Operation & Maintenance",
    "Plant Upgrade or Automation",
    "Audit, Survey or Consultancy",
    "Other",
];

export default function EnquiryForm({ title = "Send Us a Message", bare = false, source = "contact", defaultMessage = "" }: { title?: string; bare?: boolean; source?: "contact" | "quote" | "home"; defaultMessage?: string }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: defaultMessage,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await sendEnquiry({ ...formData, source });
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("Enquiry error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <Card className={bare ? "p-0 border-0 rounded-none" : "p-8"}>
              <h2 className="mb-6 text-2xl font-semibold tracking-tight text-ink">
                {title}
              </h2>

              {submitStatus === "success" && (
                <div className="flex items-center p-4 mb-6 border border-green-200 rounded-lg bg-green-50">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-500" />
                  <div>
                    <h3 className="font-medium text-green-800">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-sm text-green-600">
                      We will get back to you within 48 hours.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="p-4 mb-6 border border-red-200 rounded-lg bg-red-50">
                  <h3 className="font-medium text-red-800">
                    Error Sending Message
                  </h3>
                  <p className="text-sm text-red-600">
                    Please try again or contact us directly by phone.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block mb-2 text-sm font-medium text-slate-700"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 transition-all duration-300 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block mb-2 text-sm font-medium text-slate-700"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 transition-all duration-300 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block mb-2 text-sm font-medium text-slate-700"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 transition-all duration-300 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      placeholder="+91 and 10-digit number"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="company"
                      className="block mb-2 text-sm font-medium text-slate-700"
                    >
                      Company/Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 transition-all duration-300 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      placeholder="Your company name"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block mb-2 text-sm font-medium text-slate-700"
                  >
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 transition-all duration-300 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block mb-2 text-sm font-medium text-slate-700"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 transition-all duration-300 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-vertical"
                    placeholder="Plant type, capacity (KLD or MLD), site location and any deadline"
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  icon={Send}
                  iconPosition="right"
                  className="w-full transition-transform duration-300 transform hover:scale-105"
                  size="lg"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Card>
  );
}
