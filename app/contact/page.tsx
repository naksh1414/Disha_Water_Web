import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import Card from "@/components/Card";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";

export const metadata: Metadata = { title: "Contact Us", description: "Contact Disha Water Treatments, Sector 80 Noida, for water treatment enquiries." };

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 9899170571 ", "+91 9873355052"],
      description: "24/7 Emergency Support Available",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["rahulgarg365@yahoo.co.in"],
      description: "We respond within 24 hours",
    },
    {
      icon: MapPin,
      title: "Office",
      details: [
        "A – 4/5, Sector – 80, Phase – II",
        "Noida – 201305 (U.P.) (INDIA)",
      ],
      description: "Monday - Friday: 8AM - 6PM",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 5:00 PM"],
      description: "Emergency service available 24/7",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <PageHero title={"Contact Us"} subtitle={`Ready to discuss your water treatment needs? Get in touch with our expert team for a free consultation and personalized solution.`} />

      {/* Contact Form & Info */}
      <section className="py-16 lg:py-24">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <EnquiryForm />

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                  Get in Touch
                </h2>
                <p className="mb-8 text-lg leading-relaxed text-gray-600">
                  Have questions about our water treatment solutions? Our expert
                  team is here to help. Contact us through any of the methods
                  below, and we'll respond promptly.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="p-6">
                    <div
                      style={{ animationDelay: `${index * 0.1}s` }}
                      className="flex items-start"
                    >
                      <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 mr-4 transition-transform duration-300 transform rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 hover:scale-110">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="mb-2 text-lg font-semibold text-gray-900">
                          {info.title}
                        </h3>
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="mb-1 text-gray-600">
                            {detail}
                          </p>
                        ))}
                        <p className="mt-2 text-sm text-gray-500">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Map Placeholder */}
              <Card className="p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Visit Our Office
                </h3>
                <div className="relative overflow-hidden transition-transform duration-300 transform rounded-lg hover:scale-105">
                  <iframe
                    title="Office Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.3042603974366!2d77.40800687545773!3d28.618111375678035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ceff09d3f8b0d%3A0x94f8fc7d312b15ef!2sA-4%2F5%2C%20Phase%20II%2C%20Sector%2088%2C%20Noida%2C%20Uttar%20Pradesh%20201305%2C%20India!5e0!3m2!1sen!2sin!4v1720095022006!5m2!1sen!2sin"
                    width="100%"
                    height="256"
                    allowFullScreen={true}
                    loading="lazy"
                    className="w-full h-64 border-0"
                  ></iframe>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-gray-600">
              Find quick answers to common questions about our services and
              processes.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
              {
                question: "How long does installation take?",
                answer:
                  "Installation time varies by system size and complexity. Residential systems typically take 1-2 days, while larger commercial or industrial systems may take several weeks.",
              },
              {
                question: "Do you provide maintenance services?",
                answer:
                  "Yes, we offer comprehensive maintenance packages including regular inspections, filter replacements, and 24/7 emergency support to ensure optimal system performance.",
              },
              {
                question: "What's included in a free consultation?",
                answer:
                  "Our free consultation includes water quality testing, needs assessment, system recommendations, and a detailed quote with no obligations.",
              },
              {
                question: "Do you offer financing options?",
                answer:
                  "Yes, we provide flexible financing options for both residential and commercial customers. Contact us to discuss payment plans that fit your budget.",
              },
            ].map((faq, index) => (
              <Card key={index} className="p-6">
                <div style={{ animationDelay: `${index * 0.1}s` }}>
                  <h3 className="mb-3 text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
