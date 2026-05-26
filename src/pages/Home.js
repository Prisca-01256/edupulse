function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <div className="bg-orange-500 py-12 px-8">
        <h2 className="text-white text-4xl font-bold mb-2">Welcome To EduPulse, Prisca 👋</h2>
        <p className="text-orange-100 text-lg">Here is your academic overview for this block.</p>
      </div>

      {/* QUICK STATS */}
      <div className="px-8 py-10 grid grid-cols-3 gap-6">

        <div className="bg-white rounded-2xl shadow-md p-6 border-l-8 border-blue-600">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Current GPA</p>
          <h3 className="text-4xl font-bold text-blue-600 mt-2">3.7</h3>
          <p className="text-green-500 font-medium mt-1">↑ Great Performance</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 border-l-8 border-orange-500">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Tuition Status</p>
          <h3 className="text-4xl font-bold text-orange-500 mt-2">60%</h3>
          <p className="text-red-400 font-medium mt-1">⚠ Balance Remaining</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 border-l-8 border-green-500">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Exam Eligibility</p>
          <h3 className="text-4xl font-bold text-green-500 mt-2">Eligible</h3>
          <p className="text-green-500 font-medium mt-1">✓ Cleared to sit</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 border-l-8 border-purple-600">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Active Module</p>
          <h3 className="text-2xl font-bold text-purple-600 mt-2">CS301</h3>
          <p className="text-gray-400 font-medium mt-1">Software Engineering</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 border-l-8 border-yellow-500">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Lectures This Week</p>
          <h3 className="text-4xl font-bold text-yellow-500 mt-2">4/6</h3>
          <p className="text-yellow-500 font-medium mt-1">⚠ 2 Missed</p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 border-l-8 border-red-500">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wide">Pending Coursework</p>
          <h3 className="text-4xl font-bold text-red-500 mt-2">2</h3>
          <p className="text-red-400 font-medium mt-1">! Due this week</p>
        </div>

      </div>

      {/* AI ADVISOR SECTION */}
      <div className="mx-8 mb-8 bg-purple-600 rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">🤖</span>
          <h3 className="text-white text-2xl font-bold">EduPulse AI Advisor</h3>
        </div>
        <p className="text-purple-100 text-lg leading-relaxed">
          Prisca, your GPA of 3.7 is strong — well done. However you have missed 2 lectures 
          this week and have 2 courseworks due. Missing lectures directly affects your 
          understanding of exam content. Attend all remaining lectures this week and 
          submit your coursework on time to protect your current standing.
        </p>
      </div>

      {/* UPCOMING DEADLINES */}
      <div className="mx-8 mb-10">
        <h3 className="text-xl font-bold text-gray-700 mb-4">Upcoming Deadlines</h3>
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">

          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">Coursework</span>
              <p className="text-gray-700 font-medium">Database Systems Assignment 2</p>
            </div>
            <span className="text-red-500 font-medium">Due Tomorrow</span>
          </div>

          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium">Coursework</span>
              <p className="text-gray-700 font-medium">Software Engineering Report</p>
            </div>
            <span className="text-orange-500 font-medium">Due in 3 days</span>
          </div>

          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">Examination</span>
              <p className="text-gray-700 font-medium">Networks & Security Final Exam</p>
            </div>
            <span className="text-blue-500 font-medium">In 2 weeks</span>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;