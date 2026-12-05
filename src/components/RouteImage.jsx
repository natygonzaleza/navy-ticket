import { useState } from 'react';
import ImagePlaceholder from './ImagePlaceholder.jsx';

export default function RouteImage({ photo, thumbnail = false }) {
  const [failed, setFailed] = useState(false);
  const width = thumbnail ? 384 : 1440;

  return (
    <div className="route-image">
      {failed || !photo ? <ImagePlaceholder /> : (
        <img
          src={photo.src + '?auto=format&fit=max&q=80&w=' + width}
          alt={thumbnail ? '' : photo.alt}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
