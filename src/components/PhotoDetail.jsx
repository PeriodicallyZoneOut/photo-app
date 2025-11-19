import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const PhotoDetail = () => {
  const { id } = useParams(); // Lấy ID từ URL
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // API Picsum lấy thông tin chi tiết 1 ảnh
    fetch(`https://picsum.photos/id/${id}/info`)
      .then((res) => res.json())
      .then((data) => {
        setPhoto(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Đang tải chi tiết...</p>
    </div>
  );

  if (!photo) return <div className="container"><p>Không tìm thấy ảnh.</p></div>;

  return (
    <div className="detail-container">
      <button onClick={() => navigate(-1)} className="back-btn">
        Quay lại
      </button>

      {/* Hiển thị ảnh gốc (full size) */}
      <img 
        src={photo.download_url} 
        alt={photo.author} 
        className="detail-image" 
      />

      <div className="detail-content">
        <h2 className="detail-title">Tác phẩm #{photo.id}</h2>
        <p className="detail-author">Nhiếp ảnh gia: {photo.author}</p>
        
        <p className="detail-desc">
          Bức ảnh này có kích thước gốc là <strong>{photo.width} x {photo.height}</strong> pixels. 
        </p>

        <a href={photo.url} target="_blank" rel="noreferrer" className="source-link">
          Xem nguồn gốc tại Unsplash
        </a>
      </div>
    </div>
  );
};

export default PhotoDetail;