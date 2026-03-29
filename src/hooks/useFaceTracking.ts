import { useEffect, useRef, useState, useCallback } from "react";

export interface FaceLandmarks {
  results: any;
  isLoading: boolean;
  error: string | null;
}

export const useFaceTracking = (videoElementRef: React.RefObject<HTMLVideoElement | null>) => {
  const [landmarks, setLandmarks] = useState<FaceLandmarks>({
    results: null,
    isLoading: true,
    error: null,
  });

  const faceMeshRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);

  const onResults = useCallback((results: any) => {
    setLandmarks({
      results,
      isLoading: false,
      error: null,
    });
  }, []);

  useEffect(() => {
    if (!videoElementRef.current) return;

    const initMediaPipe = async () => {
      try {
        const { FaceMesh } = await import("@mediapipe/face_mesh");
        const camera_utils = await import("@mediapipe/camera_utils");

        const faceMesh = new FaceMesh({
          locateFile: (file: string) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
          },
        });

        faceMesh.setOptions({
          maxNumFaces: 1,
          refineLandmarks: true,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5,
          selfieMode: true,
        });

        faceMesh.onResults(onResults);
        faceMeshRef.current = faceMesh;

        if (videoElementRef.current) {
          const camera = new camera_utils.Camera(videoElementRef.current, {
            onFrame: async () => {
              if (videoElementRef.current && faceMeshRef.current) {
                await faceMeshRef.current.send({ image: videoElementRef.current });
              }
            },
            width: 1280,
            height: 720,
          });

          await camera.start();
          cameraRef.current = camera;
        }
      } catch (err: any) {
        setLandmarks((prev) => ({ ...prev, isLoading: false, error: "AI initialization failed" }));
        console.error("MediaPipe error:", err);
      }
    };

    initMediaPipe();

    return () => {
      cameraRef.current?.stop();
      faceMeshRef.current?.close();
    };
  }, [videoElementRef, onResults]);

  return landmarks;
};
