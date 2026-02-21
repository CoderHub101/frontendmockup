import Onboarding from '../../components/Onboarding'

export const metadata = {
  title: 'Onboarding - LingoLM'
}

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-cream to-white pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <Onboarding />
      </div>
    </main>
  )
}
