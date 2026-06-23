import { useState } from 'react';

export default function Support() {
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 bg-gray-50 min-h-screen text-gray-800">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-bold text-teal-800">Career Copilot Support Center</h1>
        <p className="text-gray-500 mt-1">Need help managing your job tracking pipeline? Find quick answers or contact our team below.</p>
      </div>

      {/* FAQs */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-gray-150 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-teal-900 mb-2">Q: {faq.q}</h3>
                <p className="text-sm text-gray-650 leading-relaxed">A: {faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ticket form */}
      <div className="bg-white p-6 rounded-xl border border-gray-150 shadow-sm">
        <h2 className="text-xl font-bold text-teal-900 mb-4">Submit a Support Ticket</h2>
        {ticketSubmitted ? (
          <div className="bg-emerald-50 text-emerald-800 p-4 rounded-lg border border-emerald-100 font-medium">
            Thank you! Your ticket has been logged successfully. Our team will get back to you shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Chakradhar M" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Your Email</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="chakradhar@example.com" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">How can we help you?</label>
              <textarea 
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your issue or suggestions here..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition-all"
              />
            </div>
            <div className="flex justify-end">
              <button 
                type="submit"
                className="bg-teal-800 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-teal-900 transition active:scale-95 shadow-md shadow-teal-900/10 cursor-pointer"
              >
                Send Ticket
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
