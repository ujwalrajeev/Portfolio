
interface KnobProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export default function Knob({
  label,
  value,
  min,
  max,
  onChange,
}: KnobProps) {
  const range = max - min;

  const rotation =
    range > 0
      ? ((value - min) / range) * 270 - 135
      : 0;

  function rotate(direction: number) {
    if (range <= 0) return;

    let next = value + direction;

    if (next > max) next = min;
    if (next < min) next = max;

    onChange(next);
  }

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <button
        type="button"
        className="knob relative h-20 w-20 cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8c56a]"
        onClick={() => rotate(1)}
        onContextMenu={(e) => {
          e.preventDefault();
          rotate(-1);
        }}
        aria-label={`${label}: ${value}. Activate to increase. Use right-click to decrease.`}
        title={`${label}: ${value}`}
      >
        <div className="knob-outer absolute inset-0 rounded-full" />

        <div
          className="knob-inner absolute inset-[10px] flex items-center justify-center rounded-full"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: 'transform 0.18s ease',
          }}
        >
          <div className="knob-line absolute top-2 h-6 w-[4px] rounded-full bg-[#e8c56a]" />
          <div className="h-3 w-3 rounded-full bg-[#999]" />
        </div>
      </button>

      <span className="knob-label">{label}</span>
    </div>
  );
}
