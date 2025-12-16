import './App.css'
import UseContextComponent from './component/useContext/UseContextComponent'
import UseEffectComponenet from './component/useEffectComponent'
import UseStateComponent from './component/UseStateComponent'

function App() {
 
  return (
    <>
      <div className='text-rose-400'>
        {/* use state */}
        {/* <UseStateComponent /> */}

        {/* use effect */}
        {/* <UseEffectComponenet /> */}

        {/* use context */}
        <UseContextComponent />
      
      </div>
    </>
  )
}

export default App
