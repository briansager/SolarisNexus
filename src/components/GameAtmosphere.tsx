/** Layered CSS scroll composition. Static without timeline support or with reduced motion. */
export default function GameAtmosphere() {
  return <div className="game-atmosphere" aria-hidden="true">
    <div className="atmosphere-light" />
    <div className="atmosphere-aura" />
    <div className="atmosphere-depth"><svg className="atmosphere-linework" viewBox="0 0 1000 1000" fill="none" focusable="false">
      <g stroke="currentColor" strokeWidth=".7" opacity=".5"><path d="M100 430h870M560 50v820M280 150l560 560M280 710l560-560" /><path d="M80 800h220l60-60h480M180 50v140l90 90M680 850h190v-90" /></g>
      <g className="atmosphere-orbit" stroke="currentColor" strokeWidth="1">
        <circle cx="560" cy="430" r="310" /><circle cx="560" cy="430" r="286" strokeDasharray="2 16" />
        <path stroke="#d8c18a" strokeWidth="2" d="M268 326a310 310 0 0 1 410-182M805 620a310 310 0 0 1-340 120" />
        <path stroke="#d8c18a" d="M526 112h68M526 748h68M242 396v68M878 396v68" />
        <path d="m560 102 7 18-7 18-7-18Zm328 328-18 7-18-7 18-7ZM560 758l-7-18 7-18 7 18ZM232 430l18-7 18 7-18 7Z" fill="currentColor" stroke="none" />
      </g>
      <g className="atmosphere-core" stroke="currentColor">
        <circle cx="560" cy="430" r="236" strokeWidth=".7" /><circle cx="560" cy="430" r="170" strokeDasharray="60 12 2 12" />
        <path stroke="#d8c18a" d="m560 270 160 160-160 160-160-160Z" />
        <path d="m560 320 110 110-110 110-110-110Z" opacity=".5" />
        <circle cx="560" cy="430" r="54" /><path stroke="#d8c18a" strokeWidth="2" d="M560 366v128M496 430h128m-99-35 70 70m0-70-70 70" />
        <path d="m560 402 8 20 20 8-20 8-8 20-8-20-20-8 20-8Z" fill="#d8c18a" stroke="none" />
      </g>
    </svg></div>
  </div>;
}
