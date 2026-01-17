export interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    title: 'Rust Implementation Series',
    description: 'A deep dive into systems programming with Rust by building complex tools from scratch. Implemented a functional Git clone, a concurrent web server, a TUI file manager, and a text editor to master memory management and concurrency.',
    technologies: ['Rust']
  },
  {
    title: 'TibiaCores',
    description: 'Social platform for the MMO game Tibia that streamlines team organization through shareable participation lists. Features secure authentication via Discord and Google, anonymous user accounts, and a responsive interface built with Go backend and React frontend. Designed to enhance player coordination for in-game events and activities.',
    technologies: ['Go', 'sqlc', 'PostgreSQL', 'Vue.js (typescript)'],
    githubUrl: 'https://github.com/sergot/tibiacores',
    liveUrl: 'https://tibiacores.com'
  },
  {
    title: 'SSL Support for Raku',
    description: 'Led the Google Summer of Code project for the Perl Foundation that implemented comprehensive SSL/TLS support for the Raku programming language. This module is now used by developers worldwide for secure communications.',
    technologies: ['Raku', 'C', 'OpenSSL', 'Network Protocols', 'Security'],
    githubUrl: 'https://github.com/raku-community-modules/HTTP-UserAgent'
  },
];