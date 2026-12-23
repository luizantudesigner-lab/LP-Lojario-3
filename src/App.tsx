import { useState } from 'react';
import { Nav } from './components/Nav';
import { Waitlist } from './components/Waitlist';
import { Hero } from './sections/Hero';
import { Screens } from './sections/Screens';
import { Crew } from './sections/Crew';
import { Losses } from './sections/Losses';
import { Video } from './sections/Video';
import { Intelligence } from './sections/Intelligence';
import { Team } from './sections/Team';
import { Start } from './sections/Start';
import { Plans } from './sections/Plans';
import { Faq, Final, Footer } from './sections/End';
import type { PlanName } from './lib/content';

export default function App() {
  const [plan, setPlan] = useState<PlanName | null>(null);
  const join = () => setPlan('Ainda não sei');
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Nav join={join} />
      <main id="conteudo">
        <Hero join={join} />
        <div className="day">
          <Screens />
          <Crew />
          <Losses />
        </div>
        <Intelligence join={() => setPlan('Intelligence')} />
        <Team join={join} />
        <Video />
        <div className="day">
          <Start />
          <Plans join={setPlan} />
          <Faq />
        </div>
        <Final join={join} />
      </main>
      <Footer />
      <Waitlist plan={plan} onClose={() => setPlan(null)} />
    </>
  );
}
