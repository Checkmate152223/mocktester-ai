function Home() {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
  
        <h1 className="text-6xl font-bold text-center">
          AI-Powered Exam Platform
        </h1>
  
        <p className="text-zinc-400 text-xl mt-6 text-center max-w-2xl">
          Smart mock tests, AI answer evaluation, performance analytics,
          weak area detection, and score prediction for students.
        </p>
  
        <button className="mt-10 bg-white text-black px-8 py-3 rounded-xl text-lg font-semibold hover:scale-105 transition">
          Get Started
        </button>
  
      </div>
    );
  }
  
  export default Home;