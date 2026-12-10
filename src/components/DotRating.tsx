import './DotRating.css';

interface Props {
  value: number;
  max?: number;
  onChange?: (v: number) => void;
  readonly?: boolean;
}

export function DotRating({ value, max = 5, onChange, readonly = false }: Props) {
  return (
    <span className="dot-rating">
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < value;
        return (
          <button
            key={i}
            type="button"
            className={`dot ${filled ? 'dot--filled' : ''}`}
            aria-label={`Set to ${i + 1}`}
            disabled={readonly}
            onClick={() => {
              if (onChange) {
                // clicking the current last dot deselects it
                onChange(i + 1 === value ? 0 : ((i + 1) as 0 | 1 | 2 | 3 | 4 | 5));
              }
            }}
          />
        );
      })}
    </span>
  );
}
