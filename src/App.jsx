import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PhotoList from './components/PhotoList';
import PhotoDetail from './components/PhotoDetail';
import './App.css'; // Import file CSS toàn cục

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Trang chủ hiển thị danh sách */}
        <Route path="/" element={<PhotoList />} />
        
        {/* Đường dẫn /photos cũng trỏ về danh sách */}
        <Route path="/photos" element={<PhotoList />} />
        
        {/* Đường dẫn chi tiết với tham số id */}
        <Route path="/photos/:id" element={<PhotoDetail />} />
        
        {/* Nếu gõ sai link thì tự quay về trang chủ */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;