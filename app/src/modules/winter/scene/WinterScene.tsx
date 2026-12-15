import { FirBranches } from './FirBranches'

import './winter-scene.css'

export const WinterScene = () => (
  <div className="winter-scene" aria-hidden="true">
    <FirBranches side="left" />
    <FirBranches side="right" />
    <div className="winter-scene__snow winter-scene__snow--far" />
    <div className="winter-scene__snow winter-scene__snow--near" />
  </div>
)
