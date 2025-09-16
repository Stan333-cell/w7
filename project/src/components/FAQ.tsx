import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const faqs = [
    {
      question: 'How long does a detail take?',
      answer: 'Typically 2–5 hours depending on the package and vehicle size. Bronze packages usually take 2-3 hours, Gold packages 3-4 hours, and our Platinum service can take 4-5 hours for the most thorough results.'
    },
    {
      question: 'Do I need to provide water or power?',
      answer: 'No, our mobile unit is fully equipped with its own water supply and power generation. We bring everything needed to complete your service professionally, whether you\'re at home, work, or anywhere else.'
    },
    {
      question: 'What products do you use?',
      answer: 'We use eco-friendly, professional-grade detailing products from trusted brands like Chemical Guys, Meguiar\'s, and Adam\'s. All products are safe for your vehicle\'s surfaces and environmentally responsible.'
    },
    {
      question: 'What\'s your cancellation policy?',
      answer: 'Free cancellation up to 24 hours before your appointment. For same-day cancellations, we charge 50% of the service fee. We understand things come up and try to be as flexible as possible with our scheduling.'
    },
    {
      question: 'Do you offer fleet/business services?',
      answer: 'Yes, we provide custom fleet care packages for businesses of all sizes. We offer volume discounts, scheduled maintenance programs, and can work around your business hours. Contact us for a custom quote.'
    },
    {
      question: 'Do you guarantee your work?',
      answer: 'Absolutely! We offer a 100% satisfaction guarantee. If you\'re not completely happy with our service, we\'ll come back within 48 hours to make it right at no additional charge.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, cash, and digital payments including Apple Pay and Google Pay. Payment is due upon completion of service.'
    },
    {
      question: 'How often should I get my car detailed?',
      answer: 'We recommend full detailing every 3-6 months depending on usage. Monthly maintenance washes help extend the life of your detail, while ceramic coatings can provide protection for 2-5 years.'
    }
  ];

  const toggleItem = (index: number) => {
    setOpenItems(prevOpen => 
      prevOpen.includes(index)
        ? prevOpen.filter(item => item !== index)
        : [...prevOpen, index]
    );
  };

  return (
    <section id="faq" className="relative py-20 bg-gradient-to-br from-black via-dark-charcoal to-black overflow-hidden">
      {/* Subtle animated background */}
      <div className="absolute inset-0 bg-gradient-soft"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-yellow/3 via-transparent to-brand-yellow/4"></div>
      <div className="absolute top-20 right-1/4 w-48 h-48 bg-brand-yellow/5 rounded-full blur-2xl animate-gentle-pulse"></div>
      <div className="absolute bottom-20 left-1/4 w-56 h-56 bg-brand-yellow/3 rounded-full blur-3xl animate-subtle-drift"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-300">
            Everything you need to know about our car detailing services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-medium-charcoal rounded-xl shadow-2xl border border-brand-yellow/20 overflow-hidden hover:border-brand-yellow/40 transition-all duration-300"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-light-charcoal transition-colors duration-200"
              >
                <h3 className="text-lg font-bold text-white pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openItems.includes(index) ? (
                    <Minus size={20} className="text-brand-yellow" />
                  ) : (
                    <Plus size={20} className="text-brand-yellow" />
                  )}
                </div>
              </button>
              
              <div className={`transition-all duration-300 ease-in-out ${
                openItems.includes(index) 
                  ? 'max-h-96 opacity-100' 
                  : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-6">
                  <div className="border-t border-brand-yellow/20 pt-4">
                    <p className="text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-300 mb-6">
            Still have questions? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="tel:+1234567890"
              className="px-6 py-3 bg-brand-yellow text-black font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg"
            >
              Call Us Now
            </a>
            <a
              href="mailto:info@warehousedetailing.com"
              className="px-6 py-3 border-2 border-brand-yellow text-brand-yellow font-bold rounded-xl hover:bg-brand-yellow hover:text-black transition-colors duration-200"
            >
              Send Email
            </a>
          </div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default FAQ;