import { useEffect, useRef } from "react";
import "./BlobField.css";

// A field of hand-drawn blobs that drift slowly and nudge away from the cursor.
export default function BlobField() {
  const fieldRef = useRef(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    const blobs = Array.from(field.querySelectorAll(".blob"));

    function handleMove(e) {
      const { innerWidth, innerHeight } = window;
      const dx = (e.clientX / innerWidth - 0.5) * 2;
      const dy = (e.clientY / innerHeight - 0.5) * 2;
      blobs.forEach((blob, i) => {
        const strength = (i + 1) * 6;
        blob.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
      });
    }

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div className="blob-field" ref={fieldRef} aria-hidden="true">
      <svg className="blob blob--coral" style={{ top: "6%", left: "72%" }} viewBox="0 0 200 200">
        <path fill="var(--coral)" d="M52.9,-63.3C67.4,-54.6,77.6,-37.5,80.6,-19.5C83.7,-1.6,79.6,17.2,70.1,32.2C60.6,47.2,45.7,58.4,29.1,65.2C12.5,72,-5.8,74.4,-23.1,70.1C-40.5,65.9,-56.9,54.9,-66.5,39.7C-76,24.4,-78.7,4.9,-74.6,-12.6C-70.5,-30.1,-59.6,-45.6,-45.4,-54.3C-31.2,-63,-15.6,-64.9,1.7,-67C18.9,-69.1,37.8,-71.5,52.9,-63.3Z" transform="translate(100 100)" />
      </svg>
      <svg className="blob blob--teal" style={{ top: "40%", left: "4%" }} viewBox="0 0 200 200">
        <path fill="var(--teal)" d="M45.2,-52.5C58.4,-42.6,68.5,-27.6,71.6,-11C74.7,5.7,70.8,24,60.5,38.6C50.1,53.2,33.3,64.1,14.9,68.9C-3.5,73.7,-23.5,72.5,-39.3,63.4C-55.1,54.4,-66.7,37.6,-71.1,19C-75.4,0.5,-72.5,-19.9,-62.4,-35.2C-52.4,-50.6,-35.2,-60.9,-17.6,-63.6C0.1,-66.3,18.3,-61.4,45.2,-52.5Z" transform="translate(100 100)" />
      </svg>
      <svg className="blob blob--sun" style={{ top: "70%", left: "60%" }} viewBox="0 0 200 200">
        <path fill="var(--sun)" d="M39.5,-46.5C51.9,-38.4,63.2,-27.5,67.6,-13.9C72,-0.3,69.5,16,61.5,29.1C53.5,42.2,40,52.1,25.1,58.2C10.2,64.3,-6.1,66.6,-21.6,62.8C-37.1,59,-51.8,49.1,-60.5,35.5C-69.2,21.9,-71.9,4.6,-68.4,-11.1C-64.9,-26.8,-55.2,-40.9,-42.4,-49C-29.6,-57.1,-14.8,-59.2,-0.4,-58.5C14,-57.8,27.1,-54.6,39.5,-46.5Z" transform="translate(100 100)" />
      </svg>
      <svg className="blob blob--grape" style={{ top: "12%", left: "20%" }} viewBox="0 0 200 200">
        <path fill="var(--grape)" d="M44.7,-51.6C56.5,-42.7,63.7,-26.9,66.4,-10.1C69.1,6.7,67.3,24.5,58.4,38.1C49.5,51.7,33.5,61.1,16.1,65.6C-1.3,70.1,-20.1,69.7,-35.9,62.1C-51.7,54.5,-64.5,39.7,-69.8,22.4C-75.1,5.1,-72.9,-14.7,-64.1,-30.6C-55.3,-46.5,-39.9,-58.5,-24,-64.6C-8.1,-70.7,8.3,-70.9,44.7,-51.6Z" transform="translate(100 100)" />
      </svg>
    </div>
  );
}