import MainLayout from './components/layout/MainLayout'

function App() {
  return (
    <div className="h-full w-full bg-[#d1d7db] dark:bg-[#0a1014] text-text-primary-light dark:text-text-primary-dark font-sans flex items-center justify-center relative overflow-hidden">
      {/* Background decoration for WhatsApp web style */}
      <div className="absolute top-0 left-0 w-full h-[127px] bg-primary dark:bg-primary-dark z-0 hidden md:block"></div>
      
      {/* Main App Container */}
      <div className="z-10 w-full h-full md:w-[95%] md:h-[95%] md:max-w-[1600px] md:rounded-sm shadow-xl flex bg-panel-light dark:bg-panel-dark overflow-hidden">
        <MainLayout />
      </div>
    </div>
  )
}

export default App
