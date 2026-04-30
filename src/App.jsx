
import Body from "./components/Body"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Data from "./components/Data"

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-yellow-700">
      <Header />
      <main className="grow">
        <Body  Data={Data}/>
      </main>
      <Footer />
    </div>
  )
}

export default App