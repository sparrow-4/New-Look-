
import { BrowserRouter as Router, Routes ,Route } from 'react-router-dom'
import { Home, Auth, Orders, Tables} from './Pages'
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
          <Route path="/tables" element={<Tables />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App