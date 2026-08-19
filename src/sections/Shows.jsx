import React from 'react';
import { Play } from 'lucide-react';
import { videos, bestOfVideos } from '../data/videos';
import './Shows.css';

const Shows = () => {
  const mainVideo = videos[0];
  const sideVideos = videos.slice(1);

  return (
    <section className="container section-spacing">
      <div className="section-title" style={{ justifyContent: 'space-between', display: 'flex' }}>
        <h2>Tasty Shows</h2>
        <a href="#" className="see-all-link">See all shows</a>
      </div>
      
      <div className="shows-layout">
        <div className="shows-main">
          {/* Main Large Video */}
          <div className="video-card large-video">
            <div className="video-thumbnail">
              <img src={mainVideo.image} alt={mainVideo.title} />
              <button className="play-btn">
                <Play fill="currentColor" size={24} />
              </button>
              <span className="duration">{mainVideo.duration}</span>
            </div>
            <h3 className="video-title">{mainVideo.title}</h3>
            <a href="#" className="video-link">{mainVideo.title}</a>
          </div>
          
          {/* Bottom small videos */}
          <div className="shows-grid-2">
            {sideVideos.map(video => (
              <div key={video.id} className="video-card">
                <div className="video-thumbnail">
                  <img src={video.image} alt={video.title} />
                  <button className="play-btn small">
                    <Play fill="currentColor" size={16} />
                  </button>
                  <span className="duration">{video.duration}</span>
                </div>
                <h3 className="video-title">{video.title}</h3>
                <a href="#" className="video-link">{video.title}</a>
              </div>
            ))}
          </div>
        </div>
        
        {/* Sidebar */}
        <div className="shows-sidebar">
          <div className="best-of-header">
            <h3>THE BEST OF</h3>
            <h2 className="tasty-logo-text">TASTY</h2>
          </div>
          <div className="best-of-list">
            {bestOfVideos.map((video, idx) => (
              <div key={video.id} className="best-of-item">
                <img src={video.image} alt={video.title} className="best-of-img" />
                <h4 className={`best-of-title ${idx === 2 ? 'active-pink' : ''}`}>{video.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shows;
