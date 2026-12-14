import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEOHead from '../components/SEOHead'
import './landing.css'

const scenarios = [
  { label: 'Same build', build: 'X', approval: 'Current', action: 'Answer once', body: 'The new assistant can answer “isolated” for build X. The approved limit is two checks.', mark: '✓' },
  { label: 'Build changed', build: 'Y', approval: 'For X only', action: 'Hold the reply', body: 'The service still needs an answer for X. Keep that record and ask the release owner to approve a check for Y.', mark: 'Ⅱ' },
  { label: 'Access withdrawn', build: 'X', approval: 'Withdrawn', action: 'Stop here', body: 'Send nothing. The remote task may still be waiting. Withdrawing local approval cannot undo work already accepted.', mark: '×' },
]

const layers = [
  ['01', 'Reach a service', 'Start with an authorized A2A endpoint. When there is no route, evaluate a direct peer connection or a relay you control.', 'private-http-preview', 'Compare routes'],
  ['02', 'Agree on the work', 'A team can offer one compatibility check when you ask for two. Inspect the difference before agreeing. Approve the specific job separately.', 'partnerships', 'Review an offer'],
  ['03', 'Continue the task', 'Open the original ticket with a different assistant. Check the target, the latest question and the remaining budget before sending a reply.', 'handoff', 'Follow a handoff'],
  ['04', 'Verify the outcome', 'A lost reply can hide a completed job. Check the original operation and the CI result before deciding whether another run is needed.', 'recovery', 'Trace a missing reply'],
]

export default function LandingPage({ onSearchOpen }: { onSearchOpen: () => void }) {
  const [index, setIndex] = useState(1)
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
    else document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])
  const scene = scenarios[index]
  return <div className="aa">
    <SEOHead />
    <Navbar onSearchOpen={onSearchOpen} />
    <main>
      <section className="stage wrap">
        <div>
          <div className="kicker">Decentralized agent infrastructure</div>
          <h1>Connect agents.<br/><em>Keep work<br/>on track.</em></h1>
          <p>Give another agent a job, switch assistants, and pick up the same task with the user’s latest instructions. Each team keeps control of its tools and data.</p>
          <div className="actions"><Link className="primary" to="/docs/overview">Start building ↗</Link><a href="#handoff">Try a handoff ↓</a></div>
        </div>
        <div className="diagram">
          <svg viewBox="0 0 500 407" role="img" aria-label="A release assistant and a replacement assistant both refer to work W17. A build agent retains the remote task.">
            <defs>
              <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1" fill="#375052"/></pattern>
              <linearGradient id="flow"><stop stopColor="#7be6cd"/><stop offset="1" stopColor="#b2a3ff"/></linearGradient>
            </defs>
            <rect width="500" height="407" fill="url(#dots)"/>
            <g fill="none" stroke="url(#flow)" strokeWidth="2">
              <path strokeDasharray="5 7" d="M95 87 C215 87 142 203 250 203"/>
              <path d="M95 319 C215 319 142 203 250 203 L407 203"/>
              <circle cx="250" cy="203" r="65" opacity=".3"/><circle cx="250" cy="203" r="78" opacity=".15"/>
            </g>
            <g textAnchor="middle">
              {[[95,87,'A','First assistant'],[95,319,'B','Next assistant'],[407,203,'CI','Build agent']].map(([x,y,id,name],i)=>
                <g key={id} transform={'translate('+x+' '+y+')'}>
                  <circle r="32" fill="#101e23" stroke={['#69868c','#7be6cd','#b2a3ff'][i]} strokeWidth="2"/>
                  <text y="6" fill="white" fontSize="20">{id}</text>
                  <text y="57" fill="#d2dedf" fontSize="15">{name}</text>
                </g>)}
              <circle cx="250" cy="203" r="50" fill="#93f2dc"/>
              <text x="250" y="201" fill="#102422" fontSize="22" fontWeight="700">W17</text>
              <text x="250" y="220" fill="#102422" fontSize="13">Ticket</text>
              <circle cx="345" cy="203" r="5" fill="#c5bbff"/>
            </g>
          </svg>
          <p>One work record · Two assistants · One remote task</p>
        </div>
      </section>
      <div className="band"><div className="wrap"><strong>Available today</strong> <Link to="/docs/getting-started">Native peer SDKs ↗</Link><strong>Local preview</strong> <Link to="/docs/evaluation">Agreements, handoffs and recovery ↗</Link></div></div>
      <section id="handoff" className="wrap block-aa">
        <div className="kicker">Interactive walkthrough · Local preview</div>
        <h2>Should the next assistant reply?</h2>
        <p>A build agent asks which environment to use for build X. The first assistant leaves. Change the ticket below to see what the next assistant should do.</p>
        <div className="choices" role="group" aria-label="Change the ticket">
          {scenarios.map((s,i)=><button key={s.label} aria-pressed={index===i} onClick={()=>setIndex(i)}>{s.label}</button>)}
        </div>
        <div className="example" aria-live="polite">
          <div><div className="kicker">W17 / Release check</div>
            <dl><dt>Current build</dt><dd>{scene.build}</dd><dt>Remote question</dt><dd>Environment for X?</dd><dt>Approval</dt><dd>{scene.approval}</dd></dl>
          </div>
          <div><h3>{scene.mark} &nbsp;{scene.action}</h3><p>{scene.body}</p><Link to="/docs/handoff">Inspect the decision ↗</Link></div>
        </div>
        <small>Illustration using synthetic data. No requests are sent.</small>
      </section>
      <section id="architecture" className="wrap block-aa">
        <div className="kicker">Architecture</div>
        <h2>Use the parts you need.</h2>
        {layers.map(([id,title,detail,slug,label])=><div className="layer" key={id}><span>{id}</span><h3>{title}</h3><p>{detail}</p><Link to={'/docs/'+slug}>{label} ↗</Link></div>)}
      </section>
      <section id="get-started" className="wrap block-aa">
        <div className="kicker">Developer entry points</div><h2>Start with a working example.</h2>
        <div className="actions"><Link className="primary" to="/docs/getting-started">Run two peers ↗</Link><Link to="/docs/evaluation">Replay the evidence ↗</Link><a href="https://github.com/AgentAnycast/agentanycast/tree/main/examples">Browse source ↗</a></div>
      </section>
    </main>
    <Footer />
  </div>
}
