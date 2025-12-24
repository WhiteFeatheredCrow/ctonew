export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#1a0f0f] to-[#0a0a0a]">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDEzOSwgMCwgMCwgMC4xKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
      
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-96 h-96 bg-red-900/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-800/10 rounded-full blur-3xl"></div>
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center gap-12 px-8 py-16 text-center">
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-red-600/20 via-red-500/20 to-red-600/20 blur-xl"></div>
          <div className="relative">
            <h1 className="text-7xl md:text-8xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-red-500 via-red-400 to-red-600 drop-shadow-[0_0_30px_rgba(220,38,38,0.5)]">
              DOTA 2
            </h1>
            <div className="mt-2 h-1 w-full bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-100 tracking-wide uppercase">
            Welcome to the Battle
          </h2>
          <p className="max-w-2xl text-lg text-gray-300 leading-relaxed">
            Join millions of players in the ultimate competitive gaming experience. 
            Choose your hero, master your skills, and claim victory on the battlefield.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 mt-8">
          <button className="group relative px-12 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-lg uppercase tracking-wider overflow-hidden transition-all duration-300 hover:from-red-500 hover:to-red-600 hover:scale-105 hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]">
            <span className="relative z-10">Play Now</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </button>
          
          <button className="group relative px-12 py-4 bg-transparent border-2 border-red-600 text-red-500 font-bold text-lg uppercase tracking-wider transition-all duration-300 hover:bg-red-600/10 hover:border-red-500 hover:text-red-400 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]">
            <span className="relative z-10">Learn More</span>
          </button>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl">
          <div className="group relative p-6 bg-gradient-to-b from-red-950/30 to-black/30 border border-red-900/30 backdrop-blur-sm transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 to-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="text-5xl font-black text-red-500 mb-2">100+</div>
              <div className="text-xl font-bold text-gray-300 uppercase tracking-wide">Heroes</div>
              <p className="mt-2 text-sm text-gray-400">Unique champions to master</p>
            </div>
          </div>

          <div className="group relative p-6 bg-gradient-to-b from-red-950/30 to-black/30 border border-red-900/30 backdrop-blur-sm transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 to-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="text-5xl font-black text-red-500 mb-2">∞</div>
              <div className="text-xl font-bold text-gray-300 uppercase tracking-wide">Strategies</div>
              <p className="mt-2 text-sm text-gray-400">Endless tactical possibilities</p>
            </div>
          </div>

          <div className="group relative p-6 bg-gradient-to-b from-red-950/30 to-black/30 border border-red-900/30 backdrop-blur-sm transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 to-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="text-5xl font-black text-red-500 mb-2">5v5</div>
              <div className="text-xl font-bold text-gray-300 uppercase tracking-wide">Team Battles</div>
              <p className="mt-2 text-sm text-gray-400">Intense multiplayer combat</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center gap-4 text-gray-500 text-sm">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-red-900"></div>
          <span className="uppercase tracking-widest">Epic Gaming Awaits</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-red-900"></div>
        </div>
      </main>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent"></div>
    </div>
  );
}
