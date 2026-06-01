import React from "react";

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  width?: number | string;
  height?: number | string;
}

export default function Image({
  src,
  alt,
  fill,
  priority,
  width,
  height,
  className = "",
  style,
  ...props
}: ImageProps) {
  const imageStyle: React.CSSProperties = {
    ...style,
    ...(fill
      ? {
          position: "absolute",
          height: "100%",
          width: "100%",
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          objectFit: "cover",
        }
      : {}),
  };

  // Convert fetchPriority configuration to React standard attributes
  const fetchPriority = priority ? "high" : "auto";

  return (
    <img
      src={src}
      alt={alt}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      style={imageStyle}
      className={className}
      loading={priority ? "eager" : "lazy"}
      {...({ fetchpriority: fetchPriority } as any)} // Cast for older TS definitions supporting native HTML fetchPriority
      {...props}
    />
  );
}
