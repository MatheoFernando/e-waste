import Sponsors from './components/Sponsors'
import Expectations from './components/Expectations'
import About from './components/About'
import Speakers from './components/Speakers'
import Exhibitors from './components/Exhibitors'
import TargetAudience from './components/TargetAudience'
import CTA from './components/CTA'

export default function HomePage() {
  return (
    <div className="space-y-0 w-full flex flex-col items-center">
      {/* 1. Top support organizations */}
      <Sponsors showTopOnly={true} />

      {/* 2. Stat expectations */}
      <Expectations />

      {/* 3. Event description */}
      <About />


      {/* 5. Speakers announcement */}
      <Speakers />

      {/* 6. Commercial physical booths plans */}
      <Exhibitors />

      {/* 7. Bottom confirmed organizations */}
      <Sponsors showBottomOnly={true} />

      {/* 8. Persona target audience checkmarks grid */}
      <TargetAudience />

      {/* 9. Final transition actions CTA */}
      <CTA />
    </div>
  )
}
