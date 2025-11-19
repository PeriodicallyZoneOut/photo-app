import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';

const PhotoList = () => {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Ref để theo dõi phần tử cuối cùng
  const observer = useRef();

  // Hàm fetch API
  const fetchPhotos = useCallback(async () => {
    setLoading(true);
    try {
      // Lấy 12 ảnh mỗi lần
      const res = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=12`);
      const data = await res.json();
      
      // Nối ảnh mới vào danh sách cũ
      setPhotos((prevPhotos) => [...prevPhotos, ...data]);
    } catch (error) {
      console.error("Lỗi khi tải ảnh:", error);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

  // Logic Infinite Scroll
  const lastPhotoRef = useCallback((node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        // Khi user cuộn thấy ảnh cuối cùng -> tăng page lên
        setPage((prevPage) => prevPage + 1);
      }
    });

    if (node) observer.current.observe(node);
  }, [loading]);

  return (
    <div className="container">
      <h1>Bộ Sưu Tập Ảnh</h1>
      
      <div className="photo-grid">
        {photos.map((photo, index) => {
          // Kiểm tra xem đây có phải ảnh cuối cùng không để gắn ref
          const isLastElement = photos.length === index + 1;
          
          return (
            <Link 
              to={`/photos/${photo.id}`} 
              key={`${photo.id}-${index}`} // Key duy nhất
              ref={isLastElement ? lastPhotoRef : null}
              className="photo-card"
            >
              <div className="image-wrapper">
                {/* Tối ưu: Chỉ tải ảnh nhỏ (thumbnail) 400x400 */}
                <img 
                  src={`https://picsum.photos/id/${photo.id}/400/400`} 
                  alt={photo.author}
                  loading="lazy" 
                />
              </div>
              <div className="card-info">
                <p className="author-name">{photo.author}</p>
                <p className="photo-id">ID: {photo.id}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Đang tải thêm khoảnh khắc...</p>
        </div>
      )}
    </div>
  );
};

export default PhotoList;