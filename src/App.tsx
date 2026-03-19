import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/Home'
// You can create a simple Layout component
// import Layout from './components/Layout' 

function App() {
  return (
    // <Layout>  // <-- You can wrap this later
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Add more client pages here */}
        {/* <Route path="/about" element={<AboutPage />} /> */}
        {/* <Route path="/services" element={<ServicesPage />} /> */}
      </Routes>
    // </Layout>
  )
}

export default App