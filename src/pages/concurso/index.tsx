import About from './components/About'
import FocalThemes from './components/FocalThemes'
import EvaluationCriteria from './components/EvaluationCriteria'
import Eligibility from './components/Eligibility'
import SubmissionRequirements from './components/SubmissionRequirements'

export default function Concurso() {
  return (
    <div className="space-y-0 w-full flex flex-col items-center">
      {/* 1. About the Contest concept & participant profiles */}
      <About />

      {/* 2. Checklist focal themes with professorcorporate.jpg image */}
      <FocalThemes />

      {/* 3. Dark blue container showing evaluation criteria percentages */}
      <EvaluationCriteria />

      {/* 4. Side-by-side red and green warning cards */}
      <Eligibility />

      {/* 5. Submissions details 2x2 grid & Concluding CTA gradient banner */}
      <SubmissionRequirements />
    </div>
  )
}
