/** Decorative CSS-only depth; no scroll handlers or build state. */
export default function GameAtmosphere() {
  return <div className="game-atmosphere" aria-hidden="true">
    <div className="atmosphere-light" />
    <div className="atmosphere-depth"><svg className="atmosphere-linework" viewBox="0 0 1000 1000" fill="none" focusable="false">
      <g stroke="currentColor" strokeWidth=".7"><circle cx="560" cy="430" r="310" /><circle cx="560" cy="430" r="286" strokeDasharray="2 16" /><circle cx="560" cy="430" r="236" /><path d="M120 430h880M560 0v920M244 114l632 632M244 746l632-632" opacity=".35" /><path d="M80 800h220l60-60h480M180 50v140l90 90M680 850h190v-90" opacity=".5" /></g>
      <g stroke="#d8c18a" strokeWidth="1"><path d="M268 326a310 310 0 0 1 410-182M805 620a310 310 0 0 1-340 120" /><path d="M526 112h68M526 748h68M242 396v68M878 396v68" opacity=".6" /></g>
    </svg></div>
  </div>;
}
