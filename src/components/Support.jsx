import { useState } from 'react';

export default function Support() {

  const faqs = [
    {
      q: "How do I move a job to another stage?",
      a: "You can click on the status cell directly in the active Trackers table, or click on a job to open its Detailed Dashboard on the right and click one of the stage options in the arrow path."
    },
    {
      q: "How does batch archiving and deletion work?",
      a: "Check the jobs you want to manage using the checkbox triggers. Once selected, click the 'Manage Selected' action dropdown at the top to archive or permanently delete them."
    },
    {
      q: "Can I edit details like Salary, Location, or Deadlines inline?",
      a: "Yes! Simply click on the values of the cells in the trackers dashboard table. A border highlight will appear, allowing you to edit the values inline. Click enter or outside the cell to save to the database."
    }
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 bg-gray-50 min-h-screen text-gray-800">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-bold text-teal-800">Job Tracker Support Center</h1>
        <p className="text-gray-500 mt-1">Need help managing your job tracking pipeline? Find quick answers or contact our team below.</p>
      </div>

      {/* FAQs */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-teal-900 mb-2">Q: {faq.q}</h3>
                <p className="text-sm text-gray-650 leading-relaxed">A: {faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
