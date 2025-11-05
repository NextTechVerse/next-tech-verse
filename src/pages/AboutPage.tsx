import React from 'react';
import { Link } from 'react-router-dom';

type TeamMember = {
  name: string;
  role: string;
  bio: string;
  email?: string;
  linkedin?: string;
  github?: string;
};

const team: TeamMember[] = [
  {
    name: 'Ankit Kumar',
    role: 'Co-Founder',
    bio: '',
  },
  {
    name: 'Shreya Sinha',
    role: 'Co-Founder',
    bio: '',
  }  
];

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen py-16 px-4 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-display font-bold mb-6">About Us</h1>
        <p className="text-gray-400 mb-8">
          NextTechVerse is building modern web experiences. Meet the team driving the vision.
        </p>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <div key={m.name} className="bg-gray-900/60 border border-gray-800 rounded-lg p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary-500 to-tech-500 flex items-center justify-center text-xl font-bold">
                  {m.name.split(' ').map(n => n[0]).slice(0,2).join('')}
                </div>
                <div>
                  <div className="text-lg font-semibold">{m.name}</div>
                  <div className="text-sm text-gray-400">{m.role}</div>
                </div>
              </div>

              <p className="text-gray-300 mb-4">{m.bio}</p>

              <div className="flex items-center gap-3 text-sm">
                {m.email && (
                  <a className="text-primary-400 hover:underline" href={`mailto:${m.email}`}>Email</a>
                )}
                {m.linkedin && (
                  <a className="text-primary-400 hover:underline" href={m.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                )}
                {m.github && (
                  <a className="text-primary-400 hover:underline" href={m.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-sm text-gray-500">
          <p>
            Want to join us? <Link to="/contact" className="text-primary-400 hover:underline">Get in touch</Link>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;