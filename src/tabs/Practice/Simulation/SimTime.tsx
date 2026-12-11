import { STRINGS } from '../../../strings';

interface Props {
  hours: number;
  minutes: number;
  set: (hours: number, minutes: number) => void;
}

const clamp = (value: string, max: number) =>
  Math.max(0, Math.min(max, Math.floor(Number(value)) || 0));

// How long the simulation runs, in hours and minutes.
export default function SimTime({ hours, minutes, set }: Props) {
  return (
    <fieldset className="sim-field sim-time">
      <legend>{STRINGS.simTime}</legend>
      <label>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          max={10}
          value={hours}
          onChange={(e) => set(clamp(e.target.value, 10), minutes)}
        />
        {STRINGS.simHours}
      </label>
      <label>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          max={59}
          value={minutes}
          onChange={(e) => set(hours, clamp(e.target.value, 59))}
        />
        {STRINGS.simMinutes}
      </label>
    </fieldset>
  );
}
