type Skill = {
  name: string;
  icon?: string;
};

type SkillGroup = {
  label: string;
  skills: Skill[];
};

const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React', icon: 'devicon-react-original colored' },
      { name: 'Next.js', icon: 'devicon-nextjs-original' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
      { name: 'Vue 3', icon: 'devicon-vuejs-plain colored' },
      { name: 'Nuxt 3', icon: 'devicon-nuxtjs-plain colored' },
      { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
      { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original colored' },
    ],
  },
  {
    label: 'Backend & data',
    skills: [
      { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
      { name: 'Express.js', icon: 'devicon-express-original' },
      { name: 'REST APIs' },
      { name: 'WebSockets' },
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored' },
      { name: 'Prisma' },
      { name: 'Supabase', icon: 'devicon-supabase-plain colored' },
      { name: 'Firebase Firestore', icon: 'devicon-firebase-plain colored' },
      { name: 'MySQL', icon: 'devicon-mysql-original colored' },
      { name: 'Server actions' },
    ],
  },
  {
    label: 'Cloud & integrations',
    skills: [
      { name: 'Google Cloud Platform', icon: 'devicon-googlecloud-plain colored' },
      { name: 'Docker', icon: 'devicon-docker-plain colored' },
      { name: 'Vercel', icon: 'devicon-vercel-original' },
      { name: 'Google OAuth 2.0' },
      { name: 'Stripe API' },
      { name: 'Gemini API' },
      { name: 'Clerk' },
      { name: 'Git', icon: 'devicon-git-plain colored' },
      { name: 'GitHub', icon: 'devicon-github-original' },
      { name: 'CI/CD' },
    ],
  },
  {
    label: 'AI & machine learning',
    skills: [
      { name: 'TensorFlow', icon: 'devicon-tensorflow-original colored' },
      { name: 'OpenCV', icon: 'devicon-opencv-plain colored' },
      { name: 'scikit-learn' },
      { name: 'DeepFace' },
    ],
  },
  {
    label: 'Languages & delivery',
    skills: [
      { name: 'Python', icon: 'devicon-python-plain colored' },
      { name: 'Java', icon: 'devicon-java-plain colored' },
      { name: 'C++', icon: 'devicon-cplusplus-plain colored' },
      { name: 'Functional testing' },
      { name: 'API testing' },
      { name: 'Agile / Scrum' },
    ],
  },
];

function SkillChip({ skill }: { skill: Skill }) {
  return (
    <span className="skill-item">
      {skill.icon && <i aria-hidden="true" className={skill.icon}></i>}
      {skill.name}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="fade-in" suppressHydrationWarning>
      <h2>Tech stack</h2>
      <div className="divider"></div>

      <div className="skills-grid">
        {skillGroups.map(group => (
          <article className="skills-group" key={group.label}>
            <h3 className="skills-group-label">{group.label}</h3>
            <div className="skills-list">
              {group.skills.map(skill => (
                <SkillChip skill={skill} key={`${group.label}-${skill.name}`} />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
