//import React from 'react';
//import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
//import LoginPage from "./components/LoginPage.jsx";
//import MainPage from "./components/MainPage.jsx";
import'./App.css';
import Layout from "./components/layout.jsx";
import Home from "./pages/home.jsx";
import Detail from "./pages/detail.jsx";
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<Home />} />
            <Route path='/:slug' element={<Detail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
