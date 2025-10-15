import Greeting from './components/Greeting'
import Counter from './components/Counter'
import './App.css'

const App = () => {
  return (
    <div className="App">
      <Greeting name="Dapo" />
      <Counter />
    </div>
  )
}

export default App
