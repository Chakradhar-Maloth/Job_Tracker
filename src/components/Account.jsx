export default function Account() {
  const user = {
    name: "Chakradhar M",
    email: "chakradhar@example.com",
    role: "Premium Software Engineer Candidate",
    avatar: "CM",
    joinedDate: "June 2026",
    trackersCount: 12
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 bg-gray-50 min-h-screen text-gray-800">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-bold text-teal-800">Your Account</h1>
        <p className="text-gray-500 mt-1">Manage your developer profile and connect with the developer network.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="md:col-span-1 bg-white p-6 rounded-xl border border-gray-150 shadow-sm text-center flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-teal-800 text-white flex items-center justify-center text-3xl font-bold mb-4 shadow-md shadow-teal-900/10">
            {user.avatar}
          </div>
          <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
          <p className="text-sm text-gray-500 font-medium mb-4">{user.role}</p>
          
          <div className="w-full border-t border-gray-100 pt-4 space-y-2 text-left text-sm text-gray-600">
            <div className="flex justify-between">
              <span className="text-gray-400">Email:</span>
              <span className="font-medium text-gray-800">{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Member Since:</span>
              <span className="font-medium text-gray-800">{user.joinedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Trackers Active:</span>
              <span className="font-semibold text-teal-800">{user.trackersCount}</span>
            </div>
          </div>
        </div>

        {/* Gitter Chat Integration */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl border border-gray-150 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
              <h2 className="text-xl font-bold text-teal-900">Career Copilot Live Gitter Community</h2>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Connect with thousands of other developers on Gitter to talk about interviews, resume reviews, referrals, and salary negotiations. Get advice in real time from peers and mentors.
            </p>

            {/* Mock chat preview */}
            <div className="border border-gray-150 rounded-lg overflow-hidden bg-gray-50 text-xs">
              <div className="bg-gray-100 px-3 py-2 border-b border-gray-150 text-gray-600 font-bold flex justify-between">
                <span>gitter.im/career-copilot/community</span>
                <span className="text-emerald-600">● 142 online</span>
              </div>
              <div className="p-3 space-y-3 font-mono text-gray-700 min-h-[120px]">
                <div>
                  <span className="text-purple-700 font-bold">@alex_dev:</span>
                  <span className="ml-1 text-gray-600">Hey guys, just cracked the Google L4 round! Anyone here from the Bangalore office?</span>
                </div>
                <div>
                  <span className="text-teal-700 font-bold">@priya_tech:</span>
                  <span className="ml-1 text-gray-600">Awesome Alex! Use the salary negotiating tracker in Career Copilot, it helps.</span>
                </div>
                <div>
                  <span className="text-rose-700 font-bold">@dev_m:</span>
                  <span className="ml-1 text-gray-600">Does anyone know if Google allows fully remote for L3?</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <a 
              href="https://gitter.im" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition active:scale-95 flex items-center gap-2 shadow-md shadow-rose-650/15"
            >
              Open Gitter Chat Room
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
