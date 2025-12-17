import './App.css'
import CustomHookComponent from './component/CustomHookComponent'
import EventMoreREactComponent from './component/EvenMoreReactComponent'
import UseContextComponent from './component/useContext/UseContextComponent'
import UseEffectComponenet from './component/useEffectComponent'
import UseReducerComponent from './component/useReducerComponent'
import UseRefComponent from './component/useRefComponent'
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
        {/* <UseContextComponent /> */}

        {/* use reducer */}
        {/* <UseReducerComponent /> */}

        {/* use ref */}
        {/* <UseRefComponent /> */}

        {/* Custom Hooks => use Memo */}
        {/* <CustomHookComponent /> */}

        {/* Components: Exporting Props as an interface */}
        <EventMoreREactComponent />

      </div>
    </>
  )
}

export default App
// https://www.youtube.com/watch?v=zM_ZiSl2n2E   24:14