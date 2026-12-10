import './index.css'
import './components/shared.css'
import { CharacterHeader } from './components/CharacterHeader'
import { Attributes } from './components/Attributes'
import { Skills } from './components/Skills'
import { Trackers } from './components/Trackers'
import { EdgePerks } from './components/EdgePerks'
import { Combat } from './components/Combat'
import { AdvantagesFlaws } from './components/AdvantagesFlaws'
import { Notes } from './components/Notes'
import './App.css'

export default function App() {
  return (
    <div className="app-layout">
      <CharacterHeader />
      <div className="main-columns">
        <div className="col-left">
          <Attributes />
          <Skills />
        </div>
        <div className="col-right">
          <Trackers />
          <EdgePerks />
          <Combat />
          <AdvantagesFlaws />
          <Notes />
        </div>
      </div>
    </div>
  )
}
