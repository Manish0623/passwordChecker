/* eslint-disable no-unused-vars */
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import PasswordChecker from './components/PasswordChecker'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div >
      <PasswordChecker/>
    </div>
    </>
  )
}

export default App
