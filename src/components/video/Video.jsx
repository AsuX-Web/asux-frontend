'use client'
import YouTube from 'react-youtube'

export default function VideoPlayer({ videoLink }) {
  if (!videoLink) return null; // handle empty link

  // Extract the video ID from URL
  const videoId = videoLink.split('v=')[1]?.split('&')[0];

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
    },
  }

  return (
    <div className="video-container aspect-video">
      <YouTube
        videoId={videoId}
        opts={opts}
        className="w-full h-full"
      />
    </div>
  )
}
