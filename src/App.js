
import './App.css';

import React from 'react';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import { Login } from './components/Login';
import {Signup} from './components/Signup';

import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
      </Routes>
    </Router>
    </>
  );
}

export default App;
