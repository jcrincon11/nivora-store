"use client";

import { useState } from "react";
import Image from "next/image";

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div className="gallery">
      <div className="pdp__frame">
        {current ? (
          <Image src={current} alt={name} fill priority sizes="(min-width: 60rem) 55vw, 95vw" />
        ) : (
          <span className="tile__soon">
            <Image src="/brand/931-mark.png" alt="" width={110} height={150} className="tile__mark" />
            <span className="tile__type">Coming soon</span>
          </span>
        )}
      </div>
      {images.length > 1 && (
        <ul className="thumbs" aria-label="Fotos del producto">
          {images.map((src, i) => (
            <li key={src}>
              <button type="button" className="thumb" aria-pressed={i === active} aria-label={`Foto ${i + 1} de ${images.length}`} onClick={() => setActive(i)}>
                <Image src={src} alt="" fill sizes="96px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
