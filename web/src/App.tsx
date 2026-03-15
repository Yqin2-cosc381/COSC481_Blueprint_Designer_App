import SideBar from './sidebar'
import Docker from './docker'
import UserBar from './user'
import SignupModel from './signup'
import LoginPopup from './login'
import './App.css'

function App() {
  return (
    <div className="flex justify-start w-full">
      <SideBar />
      <div className="flex h-screen w-full flex-col bg-[#666666]">
        <div className="h-[60px]">
          <UserBar></UserBar>
        </div>
        <div className="flex-1 flex justify-start bg-[#ffffff]">
          <main className="flex-grow">
            <h1 className="text-2xl font-semibold">Blue Print Designer</h1>
            In Progress to Integrate Unity
          </main>
          <div className="bg-blue-500 min-w-[200px] max-w-[10%] flex-grow">
            <Docker></Docker>
          </div>
        </div>
      </div>
      <div>
        <SignupModel/>
        <LoginPopup/>
      </div>
    </div>
  )
}

export default App
