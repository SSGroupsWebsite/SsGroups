import Image from "next/image";

/** next/image that renders nothing when no picture has been chosen in the admin panel. */
export default function Img({ src, alt = "", ...props }) {
  if (!src) return null;
  return <Image src={src} alt={alt} {...props} />;
}
