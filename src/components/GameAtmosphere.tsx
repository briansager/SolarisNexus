/** Layered elemental atmosphere with acoustic resonance rings and wave horizon. */
export default function GameAtmosphere({ element }: { element?: string }) {
  return (
    <div className="game-atmosphere" data-element={element} aria-hidden="true">
      <div className="atmosphere-light" />
      <div className="atmosphere-aura" />
      <div className="atmosphere-wave" />
      <div className="atmosphere-depth">
        <svg className="atmosphere-linework" viewBox="0 0 1000 1000" fill="none" focusable="false">
          <g stroke="currentColor" strokeWidth=".7" opacity=".42">
            <path d="M100 430h870M560 50v820M280 150l560 560M280 710l560-560" />
            <path d="M80 800h220l60-60h480M180 50v140l90 90M680 850h190v-90" />
          </g>
          <g className="atmosphere-orbit" stroke="currentColor" strokeWidth="1.1">
            <circle cx="560" cy="430" r="325" />
            <circle cx="560" cy="430" r="292" strokeDasharray="3 16" />
            <path className="atmosphere-accent-stroke" strokeWidth="2.4" d="M254 322a325 325 0 0 1 428-190M816 626a325 325 0 0 1-354 126" />
            <path className="atmosphere-accent-stroke" d="M526 98h68M526 762h68M228 396v68M892 396v68" />
            <path d="m560 88 7 18-7 18-7-18Zm342 342-18 7-18-7 18-7ZM560 772l-7-18 7-18 7 18ZM218 430l18-7 18 7-18 7Z" fill="currentColor" stroke="none" />
          </g>
          <g className="atmosphere-core" stroke="currentColor">
            <circle cx="560" cy="430" r="236" strokeWidth=".8" />
            <circle cx="560" cy="430" r="170" strokeDasharray="60 12 2 12" />
            <path className="atmosphere-accent-stroke" d="m560 270 160 160-160 160-160-160Z" />
            <path d="m560 320 110 110-110 110-110-110Z" opacity=".48" />
            <circle cx="560" cy="430" r="54" />
            <path className="atmosphere-accent-stroke" strokeWidth="2" d="M560 366v128M496 430h128m-99-35 70 70m0-70-70 70" />
            <path className="atmosphere-accent-fill" d="m560 402 8 20 20 8-20 8-8 20-8-20-20-8 20-8Z" stroke="none" />
          </g>
        </svg>
      </div>
    </div>
  );
}
