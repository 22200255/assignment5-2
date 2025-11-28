import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import List from './components/List';
import Detail from './components/Detail';
import Create from './components/Create';
import Update from './components/Update';
import './my.css'; // 커스텀 CSS는 그 뒤에 (덮어쓰기 위해)


function App() {
  return (
    <div className="container">
      {}
      <h1 className="mt-4 mb-4 text-center text-primary fw-bold">
        📚 나만의 단어장 (Router Ver.)
      </h1>
      
      <Routes>
        {}
        <Route path="/" element={<Navigate to="/list" />} />
        
        {}
        <Route path="/list" element={<List />} />
        
        {}
        <Route path="/detail/:id" element={<Detail />} />
        
        {}
        <Route path="/create" element={<Create />} />
        
        {}
        <Route path="/update/:id" element={<Update />} />
      </Routes>
    </div>
  );
}

export default App;