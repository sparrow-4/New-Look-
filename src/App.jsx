
import { BrowserRouter as Router, Routes ,Route } from 'react-router-dom'
import { Home, Auth, Orders } from './Pages'
import Header from './components/shared/header'

const App = () => {
  return (
    <div>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App