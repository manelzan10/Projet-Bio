import Navbar from './components/Navbar'
import Home from './pages/Home'
import Laboratory from './pages/Laboratory'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />
        <Laboratory />
      </main>
    </>
  )
}

export default App