// Fix for "images are too large / wrong format":
// f_auto  -> serves AVIF/WebP when the browser supports it
// q_auto  -> picks a good compression level automatically
// w_      -> resizes to the width the layout actually needs
// c_limit -> never upscales
export default function cloudinaryLoader({ src, width, quality }) {
  const q = quality ? `q_${quality}` : "q_auto";
  return `https://res.cloudinary.com/dzpi2dpkl/image/upload/f_auto,${q},w_${width},c_limit/${src}`;
}
