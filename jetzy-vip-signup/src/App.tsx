import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './landing'
import Signup from './Signup'
import Success from './Success'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  );
}
