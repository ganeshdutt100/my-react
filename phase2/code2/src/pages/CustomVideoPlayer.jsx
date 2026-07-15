import React, { useRef, useState } from "react";

export function CustomVideoPlayer() {
  // 1. useRef se video element ko pakda (Kyinki hume .play() aur .pause() chalana hai)
  const videoRef = useRef(null);

  // 2. useState se screen par Play/Pause button aur progress bar ko update karenge
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Function 1: Video ko Play ya Pause karne ke liye
  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause(); // HTML video ko pause kiya
      setIsPlaying(false); // State badli taaki button par "Play" likha aa jaye
    } else {
      videoRef.current.play(); // HTML video ko play kiya
      setIsPlaying(true); // State badli taaki button par "Pause" likha aa jaye
    }
  };

  // Function 2: Jaise-jaise video chalegi, yeh time ko update karega
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  // Function 3: Jab video load ho jaye, toh total duration (length) pata karne ke liye
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  // Function 4: Progress bar (Seek bar) ko aage-piche karne ke liye
  const handleSeek = (e) => {
    const time = Number(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time; // Video ka time badla
      setCurrentTime(time); // Slider ki state badli
    }
  };

  return (
    <div style={styles.container}>
      <h2>🎥 My Custom React Video Player</h2>

      {/* VIDEO TAG: Isme humne videoRef connect kiya hai */}
      <video
        ref={videoRef}
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
        style={styles.video}
        onTimeUpdate={handleTimeUpdate} // Har second chalega jab video chalegi
        onLoadedMetadata={handleLoadedMetadata} // Video load hote hi chalega
        onClick={togglePlay} // Video par click karne par bhi play/pause hoga
      />

      {/* CUSTOM CONTROLS PANEL */}
      <div style={styles.controls}>
        {/* Play/Pause Button - Iska text State par depend karta hai */}
        <button onClick={togglePlay} style={styles.button}>
          {isPlaying ? "⏸️ Pause" : "▶️ Play"}
        </button>

        {/* Custom Progress Bar (Seek Bar) */}
        <input
          type="range"
          min={0}
          max={duration || 100}
          value={currentTime}
          onChange={handleSeek}
          style={styles.progressBar}
        />

        {/* Time Display */}
        <span style={styles.timeText}>
          {Math.floor(currentTime)}s / {Math.floor(duration)}s
        </span>
      </div>
    </div>
  );
}

// Simple CSS-in-JS Styles taaki player sundar dikhe
const styles = {
  container: {
    maxWidth: "600px",
    margin: "20px auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#222",
    padding: "15px",
    borderRadius: "10px",
    color: "#fff",
  },
  video: {
    width: "100%",
    borderRadius: "8px",
    cursor: "pointer",
  },
  controls: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "10px",
    gap: "10px",
  },
  button: {
    padding: "8px 15px",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "#007BFF",
    color: "white",
    border: "none",
    borderRadius: "5px",
  },
  progressBar: {
    flex: 1,
    cursor: "pointer",
  },
  timeText: {
    fontSize: "14px",
    minWidth: "70px",
  },
};
