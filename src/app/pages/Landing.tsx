import { Link } from 'react-router'

export function Landing() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', background: '#09090b', color: '#e4e4e7', minHeight: '100vh' }}>

      {/* Emergency Banner */}
      <div style={{ background: '#7f1d1d', borderBottom: '3px solid #991b1b', padding: '12px 20px', textAlign: 'center', position: 'sticky', top: 0, zIndex: 100 }}>
        <p style={{ margin: 0, color: '#fca5a5', fontWeight: 600, fontSize: 14 }}>
          🆘 In Crisis? Call the National Problem Gambling Helpline:{' '}
          <a href="tel:1-800-522-4700" style={{ color: '#fef08a', fontWeight: 700 }}>1-800-522-4700</a> (24/7)
        </p>
      </div>

      {/* Header */}
      <header style={{ background: '#450a0a', borderBottom: '3px solid #6B5010', padding: '16px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 48, height: 48, background: '#6B5010', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>🎲</div>
            <div>
              <div style={{ color: '#B8860B', fontSize: 24, fontWeight: 700 }}>UrgeTracker</div>
              <div style={{ color: '#8B6914', fontSize: 13 }}>Your Recovery Companion</div>
            </div>
          </div>
          <Link to="/login" style={{ background: '#8B6914', color: '#09090b', padding: '10px 28px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 16 }}>
            Start Free Today
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section style={{ padding: '80px 24px', textAlign: 'center', background: 'linear-gradient(180deg, #450a0a 0%, #18181b 100%)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h1 style={{ fontSize: 52, color: '#B8860B', fontWeight: 700, lineHeight: 1.2, margin: '0 0 20px' }}>
            You're Not Broken.<br />You Can Heal.
          </h1>
          <p style={{ fontSize: 22, color: '#D4A82E', margin: '0 0 12px', fontWeight: 500 }}>
            Evidence-based CBT tools to help you break free from gambling addiction
          </p>
          <p style={{ fontSize: 17, color: '#a1a1aa', margin: '0 auto 36px', maxWidth: 720, lineHeight: 1.8 }}>
            Whether you've lost relationships, money, or hope—recovery is possible. You don't have to face gambling urges alone anymore.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 20 }}>
            <Link to="/login" style={{ background: '#8B6914', color: '#09090b', padding: '14px 36px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 17 }}>
              Get Started Free
            </Link>
            <a href="#understanding" style={{ background: 'transparent', color: '#B8860B', border: '2px solid #8B6914', padding: '14px 36px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 17 }}>
              Learn More
            </a>
          </div>
          <p style={{ fontSize: 14, color: '#71717a' }}>✓ No credit card required &nbsp; ✓ 100% confidential &nbsp; ✓ Start in 2 minutes</p>
        </div>
      </section>

      {/* Impact */}
      <section id="understanding" style={{ padding: '80px 24px', background: '#18181b' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 38, color: '#B8860B', fontWeight: 700, margin: '0 0 12px' }}>The Real Cost of Gambling Addiction</h2>
          <p style={{ textAlign: 'center', fontSize: 17, color: '#8B6914', margin: '0 auto 48px', maxWidth: 700 }}>Gambling doesn't just affect your bank account—it impacts every aspect of your life</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {[
              { icon: '💔', title: 'Relationships', items: ['Broken trust with partners and family', 'Isolation from friends and social circles', 'Lying about losses and whereabouts', 'Missed important life events'] },
              { icon: '💰', title: 'Financial Ruin', items: ['Depleted savings and retirement accounts', 'Mounting credit card and loan debt', 'Risk of bankruptcy or foreclosure', 'Lost income from work problems'] },
              { icon: '🧠', title: 'Mental Health', items: ['Anxiety and constant stress', 'Depression and feelings of hopelessness', 'Shame, guilt, and low self-worth', 'Suicidal thoughts in severe cases'] },
              { icon: '💼', title: 'Career & Future', items: ['Poor performance and missed deadlines', 'Job loss due to gambling at work', 'Damaged professional reputation', 'Limited career opportunities'] },
              { icon: '🏥', title: 'Physical Health', items: ['Insomnia and sleep disturbances', 'Headaches and muscle tension', 'Digestive problems and appetite changes', 'High blood pressure and heart issues'] },
              { icon: '⚖️', title: 'Legal Problems', items: ['Theft or embezzlement to fund gambling', 'Fraud and deceptive behaviors', 'Criminal charges and legal fees', 'Loss of professional licenses'] },
            ].map(card => (
              <div key={card.title} style={{ background: '#27272a', border: '2px solid #6B5010', borderRadius: 12, padding: 28 }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{card.icon}</div>
                <h3 style={{ color: '#B8860B', fontSize: 20, fontWeight: 700, margin: '0 0 10px' }}>{card.title}</h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {card.items.map(item => (
                    <li key={item} style={{ color: '#a1a1aa', padding: '6px 0 6px 20px', position: 'relative', fontSize: 14 }}>
                      <span style={{ position: 'absolute', left: 0, color: '#8B6914' }}>→</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 24px', background: '#450a0a', borderTop: '3px solid #6B5010', borderBottom: '3px solid #6B5010' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h3 style={{ textAlign: 'center', color: '#B8860B', fontSize: 30, margin: '0 0 8px' }}>You're Not Alone</h3>
          <p style={{ textAlign: 'center', color: '#8B6914', margin: '0 auto 40px', maxWidth: 600 }}>Millions struggle with gambling addiction. Understanding the scope helps us fight it together.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, textAlign: 'center' }}>
            {[
              { stat: '2-3%', label: 'of U.S. adults struggle with gambling problems', note: "That's 6-9 million people" },
              { stat: '$119B', label: 'lost annually to gambling in the U.S.', note: 'More than movies, music & video games combined' },
              { stat: '5-10x', label: 'higher suicide rate among problem gamblers', note: 'One of the highest rates of any addiction' },
              { stat: '$55K', label: 'average debt accumulated by problem gamblers', note: 'Often taking years to recover from' },
            ].map(s => (
              <div key={s.stat}>
                <div style={{ fontSize: 48, color: '#B8860B', fontWeight: 700 }}>{s.stat}</div>
                <p style={{ color: '#8B6914', margin: '8px 0 4px', fontSize: 15 }}>{s.label}</p>
                <small style={{ color: '#71717a', fontSize: 13 }}>{s.note}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 24px', background: '#18181b' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 38, color: '#B8860B', fontWeight: 700, margin: '0 0 12px' }}>Your Path to Recovery Starts Here</h2>
          <p style={{ textAlign: 'center', fontSize: 17, color: '#a1a1aa', margin: '0 auto 48px', maxWidth: 700, lineHeight: 1.8 }}>
            UrgeTracker combines evidence-based CBT with modern technology to give you 24/7 support.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {[
              { icon: '📊', title: 'Track Your Urges', desc: 'Log every urge with details about intensity, triggers, and context. Visualize patterns over time with interactive charts.' },
              { icon: '💬', title: '24/7 CBT Chatbot', desc: 'When an urge hits at 3 AM, our AI-powered CBT companion is there. Get instant cognitive reframing and work through urges in real-time.' },
              { icon: '🎰', title: 'Coping Slot Machine', desc: 'Transform the urge to gamble into positive action. Pull the lever to receive evidence-based coping strategies.' },
              { icon: '📈', title: 'Progress Dashboard', desc: 'Watch your recovery unfold with detailed analytics. See urge frequency decrease and coping strategy effectiveness grow.' },
              { icon: '📜', title: 'Complete History', desc: 'Review every urge, chat session, and coping strategy. Learn from your journey and identify what works best for your recovery.' },
              { icon: '🔒', title: 'Private & Secure', desc: "Your data is encrypted and never shared. No judgment, no tracking by third parties—just a safe space for your recovery." },
            ].map(f => (
              <div key={f.title} style={{ background: '#27272a', border: '2px solid #6B5010', borderRadius: 12, padding: 28 }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.icon}</div>
                <h3 style={{ color: '#B8860B', fontSize: 20, fontWeight: 700, margin: '0 0 10px' }}>{f.title}</h3>
                <p style={{ color: '#a1a1aa', margin: 0, lineHeight: 1.7, fontSize: 15 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 24px', background: '#450a0a' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 38, color: '#B8860B', fontWeight: 700, margin: '0 0 12px' }}>Stories of Hope</h2>
          <p style={{ textAlign: 'center', fontSize: 17, color: '#8B6914', margin: '0 auto 48px', maxWidth: 700 }}>Real recovery is possible. Here's what people say about using CBT-based tools for gambling addiction.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {[
              { quote: 'I lost $80,000 and almost my marriage before finding CBT tools. Tracking my urges helped me see patterns I never noticed. Three months in, urges are 70% less frequent.', author: '— Marcus, 34, recovering for 4 months' },
              { quote: 'The chatbot feels like having a therapist in my pocket. At 2 AM when I was desperate to gamble, it walked me through challenging my thoughts. It saved me.', author: '— Jennifer, 41, 6 months gambling-free' },
              { quote: 'The slot machine feature is genius. It gives me that "pull" I crave without destroying my life. I get a coping strategy instead of losing money.', author: '— David, 28, 1 year in recovery' },
            ].map(t => (
              <div key={t.author} style={{ background: '#27272a', border: '2px solid #6B5010', borderRadius: 12, padding: 28 }}>
                <p style={{ color: '#D4A82E', fontStyle: 'italic', lineHeight: 1.8, margin: '0 0 16px', fontSize: 15 }}>"{t.quote}"</p>
                <p style={{ color: '#8B6914', fontWeight: 600, margin: 0, fontSize: 14 }}>{t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: '#7f1d1d', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ fontSize: 40, color: '#B8860B', fontWeight: 700, margin: '0 0 16px' }}>Take the First Step Today</h2>
          <p style={{ fontSize: 18, color: '#D4A82E', margin: '0 0 32px', lineHeight: 1.7 }}>
            Recovery doesn't happen overnight, but it starts with a single decision. You've read this far—you're already thinking about change.
          </p>
          <Link to="/login" style={{ background: '#8B6914', color: '#09090b', padding: '16px 48px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 18, display: 'inline-block' }}>
            Start Your Recovery Free
          </Link>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 24, flexWrap: 'wrap' }}>
            {['No credit card required', '100% confidential', 'Start in 2 minutes'].map(f => (
              <span key={f} style={{ color: '#8B6914', fontSize: 15 }}>✓ {f}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#09090b', borderTop: '3px solid #6B5010', padding: '48px 24px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 40, marginBottom: 40 }}>
            <div>
              <h4 style={{ color: '#B8860B', marginBottom: 12, fontSize: 17 }}>About UrgeTracker</h4>
              <p style={{ color: '#8B6914', lineHeight: 1.8, fontSize: 14, margin: 0 }}>Evidence-based CBT tools to support your gambling addiction recovery journey.</p>
            </div>
            <div>
              <h4 style={{ color: '#B8860B', marginBottom: 12, fontSize: 17 }}>Quick Links</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <a href="#understanding" style={{ color: '#8B6914', textDecoration: 'none', fontSize: 14 }}>Understanding Addiction</a>
                <Link to="/login" style={{ color: '#8B6914', textDecoration: 'none', fontSize: 14 }}>Get Started</Link>
              </div>
            </div>
            <div>
              <h4 style={{ color: '#B8860B', marginBottom: 12, fontSize: 17 }}>Crisis Resources</h4>
              <div style={{ background: '#450a0a', border: '2px solid #6B5010', borderRadius: 8, padding: 16 }}>
                <div style={{ borderBottom: '1px solid #6B5010', paddingBottom: 10, marginBottom: 10 }}>
                  <strong style={{ color: '#B8860B', fontSize: 13, display: 'block', marginBottom: 4 }}>National Problem Gambling Helpline</strong>
                  <a href="tel:1-800-522-4700" style={{ color: '#8B6914', fontSize: 14 }}>1-800-522-4700 (24/7)</a>
                </div>
                <div>
                  <strong style={{ color: '#B8860B', fontSize: 13, display: 'block', marginBottom: 4 }}>National Suicide Prevention Lifeline</strong>
                  <a href="tel:988" style={{ color: '#8B6914', fontSize: 14 }}>988 (24/7)</a>
                </div>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', borderTop: '2px solid #6B5010', paddingTop: 24, color: '#71717a', fontSize: 13 }}>
            <p style={{ margin: '0 0 8px' }}>⚠️ UrgeTracker is NOT a substitute for professional medical or mental health treatment.</p>
            <p style={{ margin: 0 }}>© 2026 UrgeTracker — Supporting Your Recovery Journey</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
