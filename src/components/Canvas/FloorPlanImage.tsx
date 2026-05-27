import { useEffect, useRef, useState } from 'react';
import { Image as KonvaImage } from 'react-konva';
import type Konva from 'konva';

interface FloorPlanImageProps {
  dataUrl: string;
}

export function FloorPlanImage({ dataUrl }: FloorPlanImageProps) {
  const imageRef = useRef<Konva.Image>(null);
  const [image, setImage] = useState<HTMLImageElement | undefined>(undefined);

  useEffect(() => {
    const img = new window.Image();
    img.src = dataUrl;
    img.onload = () => {
      setImage(img);
    };
  }, [dataUrl]);

  if (!image) return null;

  return <KonvaImage ref={imageRef} image={image} x={0} y={0} listening={false} />;
}
