import { useState } from 'react'
import './App.css'

const profiles = [
  {
    id: 1,
    name: 'TuteDude',
    title: 'Product Designer & Frontend Engineer',
    bio: 'I design and build calm, focused product experiences for fast-moving teams. Currently exploring AI-assisted interfaces, design systems, and high-performance UI engineering.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    skills: ['Design Systems', 'React', 'TypeScript', 'Figma', 'Prototyping', 'Accessibility'],
  },
  {
    id: 2,
    name: 'TuteDude',
    title: 'Product Designer & Frontend Engineer',
    bio: 'I help teams ship thoughtful interfaces with clean UX, reusable component systems, and collaborative workflows.',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    skills: ['UI Architecture', 'React', 'Testing', 'Interaction Design', 'Wireframing', 'Design Ops'],
  },
  {
    id: 3,
    name: 'TuteDude',
    title: 'Product Designer & Frontend Engineer',
    bio: 'I enjoy turning complex ideas into simple, polished interfaces and supporting product teams from prototype to production.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    skills: ['Product Thinking', 'JavaScript', 'Accessibility', 'Figma', 'Design Critique', 'UI Systems'],
  },
  {
    id: 4,
    name: 'TuteDude',
    title: 'Product Designer & Frontend Engineer',
    bio: 'I build scalable front-end patterns, maintain quality through iteration, and focus on clarity in every interaction.',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
    skills: ['Component Design', 'React', 'Performance', 'UX Writing', 'Mentoring', 'Collaboration'],
  },
]

function SkillBadge({ label }) {
  return <span className="skill-badge">{label}</span>
}

function PortfolioCard({
  profile,
  isDark,
  likes,
  onLike,
  onNextPhoto,
  onPrevPhoto,
  onShowAlert,
  onToggleTheme,
  currentIndex,
  totalProfiles,
}) {
  return (
    <section className="card-wrapper">
      <button type="button" className="theme-button" onClick={onToggleTheme}>
        ☀ Toggle theme
      </button>

      <article className={`portfolio-card ${isDark ? 'dark' : ''}`}>
        <div className="profile-top">
          <img src={profile.image} alt={`${profile.name} profile`} className="profile-image" />
          <div>
            <h1>{profile.name}</h1>
            <p className="title">{profile.title}</p>
          </div>
        </div>

        <p className="bio">{profile.bio}</p>

        <h2>Skills</h2>
        <div className="skills">
          {profile.skills.map((skill) => (
            <SkillBadge key={skill} label={skill} />
          ))}
        </div>

        <div className="actions">
          <button type="button" onClick={onToggleTheme}>
            ◔ {isDark ? 'Dark' : 'Light'}
          </button>
          <button type="button" onClick={onPrevPhoto} aria-label="Previous profile photo">
            ‹
          </button>
          <button type="button" onClick={onNextPhoto} aria-label="Next profile photo">
            ›
          </button>
          <span>
            {currentIndex + 1} / {totalProfiles}
          </span>
          <button type="button" onClick={onLike}>
            ♡ {likes}
          </button>
          <button type="button" className="contact" onClick={onShowAlert}>
            ✉ Contact
          </button>
        </div>
      </article>
    </section>
  )
}

function App() {
  const [isDark, setIsDark] = useState(false)
  const [profileIndex, setProfileIndex] = useState(0)
  const [likes, setLikes] = useState(128)

  const activeProfile = profiles[profileIndex]
  const totalProfiles = profiles.length

  const goToNextPhoto = () => {
    setProfileIndex((prev) => (prev + 1) % totalProfiles)
  }

  const goToPrevPhoto = () => {
    setProfileIndex((prev) => (prev - 1 + totalProfiles) % totalProfiles)
  }

  return (
    <main className={`app ${isDark ? 'dark' : ''}`}>
      <PortfolioCard
        profile={activeProfile}
        isDark={isDark}
        likes={likes}
        onLike={() => setLikes((prev) => prev + 1)}
        onNextPhoto={goToNextPhoto}
        onPrevPhoto={goToPrevPhoto}
        onShowAlert={() => alert(`Thanks for reaching out, ${activeProfile.name}!`)}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        currentIndex={profileIndex}
        totalProfiles={totalProfiles}
      />
    </main>
  )
}

export default App
