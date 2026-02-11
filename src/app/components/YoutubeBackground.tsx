"use client";

import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";

interface YoutubeBackgroundProps {
  videoId: string; // ID do vídeo do YouTube (ex: "dQw4w9WgXcQ")
}

export default function YoutubeBackground({ videoId }: YoutubeBackgroundProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Garantir que o vídeo inicie automaticamente
    if (iframeRef.current) {
      // O iframe vai tentar tocar automaticamente devido aos parâmetros da URL
    }
  }, []);

  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: -2,
      }}
    >
      <Box
        component="iframe"
        ref={iframeRef}
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&disablekb=1&iv_load_policy=3`}
        title="Background video"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "100vw",
          height: "56.25vw", // Proporção 16:9
          minHeight: "100vh",
          minWidth: "177.77vh", // Proporção 16:9
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          border: "none",
        }}
      />
    </Box>
  );
}
