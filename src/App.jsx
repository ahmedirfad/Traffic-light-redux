import React from 'react'
import { Provider } from 'react-redux'
import { store } from './redux/store'
import Traffic from './components/Traffic'

function App() {
  return (
    <Provider store = { store }>
      <Traffic/>
    </Provider>
  )
}

export default App
