import avatar from '../assets/images/avatar.jpg';
import ogCard from '../assets/images/og-card.png';
import type { SiteConfig } from '../types';

const siteConfig: SiteConfig = {
    website: 'https://adarsht27.github.io',
    avatar: {
        src: avatar,
        alt: 'Portrait of Adarsh Tripathi'
    },
    title: 'Adarsh Tripathi',
    image: {
        src: ogCard,
        alt: 'Adarsh Tripathi: Public policy, Machine learning and AI evaluation'
    },
    subtitle: 'Public policy, Machine learning and AI evaluations',
    description: 'Adarsh Tripathi is an MPP and MDS student at the Hertie School in Berlin, working on public policy, machine learning and AI evaluation.',
    headerNavLinks: [
        {
            text: 'Home',
            href: '/'
        },
        {
            text: 'Projects',
            href: '/projects'
        },
        {
            text: 'Writing',
            href: '/blog'
        },
        {
            text: 'About',
            href: '/about'
        }
    ],
    footerNavLinks: [],
    socialLinks: [
        {
            text: 'GitHub',
            href: 'https://github.com/adarsht27'
        },
        {
            text: 'Hugging Face',
            href: 'https://huggingface.co/AdarshT'
        },
        {
            text: 'LinkedIn',
            href: 'https://www.linkedin.com/in/adarsht/'
        }
    ],
    hero: {
        text: "**MPP and MDS student at the Hertie School in Berlin.** Right now I evaluate AI systems in an experimental setting, fine-tune small language models on Hugging Face, and study how algorithmic systems shape policy outcomes.",
        actions: [
            {
                text: 'See my projects',
                href: '/projects'
            }
        ]
    },
    postsPerPage: 8,
    projectsPerPage: 8
};

export default siteConfig;
