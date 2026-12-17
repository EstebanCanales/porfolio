// Banner grande del panel: el video del proyecto en loop, con el banner fijo mientras carga.
export default function BannerVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  return (
    <video
      key={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      aria-label={label}
      className="absolute inset-0 w-full h-full object-cover"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
