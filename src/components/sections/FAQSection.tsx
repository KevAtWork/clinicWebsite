import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

const FAQ_ITEMS = [
  {
    question: 'Where is Shree Maa Krupa Clinic located?',
    answer:
      'The clinic is located at 2nd Floor, Clinic Center, 13 - Manahar Plot Corner, Vidhya Nagar Main Road, Opp. Patel Boarding, Rajkot, Gujarat 360005. Elevator access and an air-conditioned waiting lounge are available for patients and seniors.',
  },
  {
    question: 'What are the consultation timings and do you accept walk-ins?',
    answer:
      'Consultations are held Monday to Friday from 10:00 AM to 6:30 PM, and Saturday from 10:00 AM to 2:30 PM (Sunday closed; emergency on-call). Walk-in patients are welcome, and calling +91 63515 39718 beforehand helps confirm the current queue.',
  },
  {
    question: 'What conditions does Dr. Samir Prajapati treat?',
    answer:
      'Dr. Prajapati specializes in Internal Medicine — including Hypertension, Type 2 Diabetes, Thyroid disorders, Rheumatological conditions (Rheumatoid Arthritis, Gout, Spondylitis), complex fevers (Dengue, Malaria, Typhoid, Chikungunya, PUO), Respiratory illnesses (Asthma, COPD, Pneumonia), and Gastrointestinal/liver conditions.',
  },
  {
    question: 'Which languages are spoken, and what payment modes are accepted?',
    answer:
      'Consultations are conducted comfortably in English, ગુજરાતી (Gujarati), and हिंदी (Hindi). Cash and all major UPI apps (Google Pay, PhonePe, Paytm, BHIM) are accepted, and receipts are provided for reimbursement purposes.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#f7f6f0] py-20 sm:py-28 border-b border-[#dedfd6]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <Reveal className="lg:col-span-4 text-left">
            <div className="editorial-kicker mb-4">
              <span className="font-mono text-[11px]">06</span>
              <span className="editorial-kicker-rule" />
              <span>Patient Questions</span>
            </div>
            <h2
              id="faq-heading"
              className="font-serif text-[clamp(2.25rem,4.2vw,3.3rem)] leading-[1.03] font-medium text-[#1f2620]"
            >
              A little clarity before your <em className="text-[#35483b] font-normal">visit.</em>
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-[1.7] text-[#555c53]">
              Quick answers to the most common questions about location, timings, consultations, and payments.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8 border-t border-[#d8dad0]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-trigger-${idx}`;

              return (
                <div key={item.question} className="border-b border-[#d8dad0]">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-6 flex items-start justify-between gap-6 text-left group cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] text-[#4f6657] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-serif text-[1.45rem] sm:text-[1.6rem] leading-[1.2] font-medium text-[#1f2620] group-hover:text-[#35483b] transition-colors">
                        {item.question}
                      </span>
                    </span>
                    <span
                      className={cn(
                        'w-8 h-8 rounded-full border border-[#c9cfc5] inline-flex items-center justify-center shrink-0 mt-0.5 text-[#35483b] transition-all duration-300',
                        isOpen && 'bg-[#35483b] border-[#35483b] text-[#f7f6f0] rotate-45'
                      )}
                      aria-hidden="true"
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-8 sm:pl-9 pr-4 sm:pr-12 text-[0.95rem] leading-[1.72] text-[#4c544b] max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
