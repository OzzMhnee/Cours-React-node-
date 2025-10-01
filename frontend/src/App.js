import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Student from './pages/Student';
import CreateStudent from './pages/CreateStudent';
import UpdateStudent from './pages/UpdateStudent';

function App() {
  return (
    <div className="App">
      <h1>Students</h1>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Student />}></Route>
          <Route path='/create' element={<CreateStudent/>}></Route>
          <Route path='/update/:id' element={<UpdateStudent/>}></Route>
        </Routes>      
      </BrowserRouter>
    </div>
  );
}

export default App;