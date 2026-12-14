import { Link } from 'react-router-dom'
import { useFadeIn } from '../hooks/useFadeIn'

const STEPS = [
  ['Share one service', 'The build owner exposes a read-only verification tool and grants a known peer access for ten minutes.'],
  ['Check the release', 'The agent asks the remote tool to compare staged files with an approved manifest. The files stay on the build machine.'],
  ['Use the result', 'The coordinator checks the digest and mismatch counts before approving the next step. The owner withdraws access.'],
]

export default function WhySection() {
  const ref = useFadeIn()

  return (
    <section className="py-24 px-6">
      <div ref={ref} className="fade-in-section max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-accent-light text-sm font-mono mb-4">Private HTTP · Local preview</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Is the build machine ready to ship?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A release agent can check a remote build through MCP without a shell account
            or a copy of the staging directory.
          </p>
        </div>
        <ol className="grid gap-8 md:grid-cols-3">
          {STEPS.map(([title, detail], index) => (
            <li key={title} className="border-t border-navy-700 pt-5">
              <span className="text-accent-light font-mono text-sm">0{index + 1}</span>
              <h3 className="text-white font-semibold mt-3 mb-2">{title}</h3>
              <p className="text-gray-400 leading-relaxed">{detail}</p>
            </li>
          ))}
        </ol>
        <p className="text-center text-gray-400 mt-10">
          Both peers need the separate preview build.{' '}
          <Link className="text-accent-light hover:underline" to="/docs/private-http-preview">
            Check requirements and test coverage →
          </Link>
        </p>
      </div>
    </section>
  )
}
