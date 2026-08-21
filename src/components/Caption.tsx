export default function Caption() {
  return (
    <div
      className="pointer-events-none absolute right-10 top-1/2 z-[1] -translate-y-1/2 text-right"
      data-framer-name="Caption"
    >
      <p className="font-['Poppins'] text-[0.83em] font-bold uppercase leading-[1.2em] tracking-wide2 text-caption">
        Drag to rotate.
        <br />
        Scroll to zoom.
      </p>
    </div>
  );
}
