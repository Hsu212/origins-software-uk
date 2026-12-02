import Link from '@/app/components/LocaleLink';
import PageShell from '@/app/components/PageShell';
import PageHero from '@/app/components/PageHero';
import LocalizedText from '@/app/components/LocalizedText';

interface PrincipleItem {
  title: string;
  body: string;
}

interface TeamMember {
  id: string;
  name: string;
  tier: string;
  role: string;
  status: string;
  focus: string;
  photo: string;
}

const principles: PrincipleItem[] = [
  { title: 'Senior ownership', body: 'The people shaping the solution stay close to delivery.' },
  { title: 'Clarity by default', body: 'Scope, trade-offs, timelines and commercial decisions are made visible early.' },
  { title: 'Engineering with context', body: 'We design software around the operational reality of the business, not just a feature list.' },
  { title: 'Built to last', body: 'We care about maintainability, observability, security and the handover after launch.' },
];

const teamMembers: TeamMember[] = [
  {
    id: 'founder',
    name: 'Htet Aung',
    tier: 'Founder',
    role: 'Chief Executive Officer',
    status: 'Active',
    focus: 'Leading company direction, AI systems, and core engineering.',
    photo: '/Htet.png',
  },
  {
    id: 'cofounder-cto',
    name: 'Hsu Myat Wai Maung',
    tier: 'Co-Founder',
    role: 'Chief Technology Officer',
    status: 'Active',
    focus: 'Co-founder and technical lead working closely on engineering and computer vision.',
    photo: '/Hsu.png',
  },
  {
    id: 'cofounder-cpo',
    name: 'Yi Wai Tun',
    tier: 'Co-Founder',
    role: 'Chief Product Officer',
    status: 'Active',
    focus: 'Co-founder guiding product direction, marketing, and growth.',
    photo: '/Yi.png',
  },
];

export default function AboutPage() {
  const [founder, ...coFounders] = teamMembers;

  return (
    <PageShell>
      <PageHero 
        eyebrow="About Origins" 
        title="A senior engineering partner for complex digital work." 
        description="Origins brings strategy, product design, software engineering and infrastructure together so ambitious teams can move from idea to dependable systems without unnecessary layers." 
      />
      
      <section className="content-section two-col">
        <div>
          <div className="section-kicker"><LocalizedText text="What we do" /></div>
          <h2><LocalizedText text="We make difficult digital work feel structured." /></h2>
        </div>
        <div className="prose">
          <p><LocalizedText text="Some projects need a product partner. Others need a technical team that can untangle an existing platform, build the next release, or prepare the infrastructure for scale. Origins is designed to cover that full range." /></p>
          <p><LocalizedText text="Our approach is deliberately senior-led: small teams, direct communication, thoughtful documentation and an emphasis on decisions that remain useful months after launch." /></p>
          <Link className="text-link" href="/services"><LocalizedText text="Explore our services" /> <span>→</span></Link>
        </div>
      </section>

      <section className="content-section">
        <div className="section-kicker"><LocalizedText text="Our principles" /></div>
        <div className="principles-grid">
          {principles.map(({ title, body }, i) => (
            <article className="feature-card modern-principle-card" key={title}>
              <div className="feature-index">0{i + 1}</div>
              <h3><LocalizedText text={title} /></h3>
              <p><LocalizedText text={body} /></p>
            </article>
          ))}
        </div>
      </section>

      <section id="team" className="content-section">
        <div className="section-kicker"><LocalizedText text="Team" /></div>
        <h2><LocalizedText text="Founder & Co-Founders" /></h2>

        <div className="mt-8 space-y-6">
          {/* Founder Spotlight */}
          <article className="feature-card modern-principle-card">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <img
                src={founder.photo}
                alt={founder.name}
                className="h-28 w-28 sm:h-36 sm:w-36 shrink-0 rounded-2xl object-cover"
              />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="feature-index">
                    <LocalizedText text={founder.tier} /> · <LocalizedText text={founder.role} />
                  </div>
                  <div className="footer-assurance">
                    <span className="footer-assurance-dot" /> <LocalizedText text={founder.status} />
                  </div>
                </div>
                <h3>{founder.name}</h3>
                <p><LocalizedText text={founder.focus} /></p>
              </div>
            </div>
          </article>

          {/* Co-Founders Row */}
          <div className="grid gap-6 md:grid-cols-2">
            {coFounders.map((member) => (
              <article className="feature-card modern-principle-card" key={member.id}>
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-2xl object-cover"
                  />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="feature-index">
                        <LocalizedText text={member.tier} /> · <LocalizedText text={member.role} />
                      </div>
                      <div className="footer-assurance">
                        <span className="footer-assurance-dot" /> <LocalizedText text={member.status} />
                      </div>
                    </div>
                    <h3>{member.name}</h3>
                    <p><LocalizedText text={member.focus} /></p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="quote-band">
        <p><LocalizedText text="“Good engineering is not only what ships. It is what remains understandable when the original team is no longer in the room.”" /></p>
      </section>

      <section className="content-section two-col">
        <div>
          <div className="section-kicker"><LocalizedText text="Let's talk" /></div>
          <h2><LocalizedText text="Bring us the difficult part." /></h2>
        </div>
        <div className="prose">
          <p><LocalizedText text="Tell us what you are building, what is not working, or what needs to happen next. We will turn that into a practical conversation about scope, team shape and delivery." /></p>
          {/* Added the base "button" class here */}
          <Link className="button button-primary" href="/contact"><LocalizedText text="Talk to Origins" /> <span>↗</span></Link>
        </div>
      </section>
    </PageShell>
  );
}
