import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

function listImages(dir: string) {
    const folderPath = join(process.cwd(), 'public', dir);
    if (!existsSync(folderPath)) return [];
    return readdirSync(folderPath)
        .filter((file) => /\.(png|jpe?g|webp|gif|avif)$/i.test(file))
        .sort((a, b) => a.localeCompare(b))
        .map((file) => `/${dir}/${encodeURIComponent(file)}`.replace(/%2F/g, '/'));
}
export const projects = [
        {
            name: 'Techfluences',
            images: 'projectphotos/techfluences',
            description: 'Started as a youth organization inspiring others using STEM and technology, designed and coded ~15 websites for other youth organizations, now serves as my outlet to share my experiences on social media. (WEBSITE IN PROGRESS)',
            date: 'July 2024 - Present',
            website: 'https://techfluences.org/',
            instagram: 'https://instagram.com/techfluences'
        },
        {
            name: 'Freeze Feds (Snowglobe)',
            images: 'projectphotos/snowglobe',
            date: 'November 2026',
            description: 'Competed in an all-girls hackathon, Snowglobe, in SF at Notion HQ. Made a game called Freeze Feds where you throw snowballs at CEOs and won 3rd place! Also got to meet NASA astronaut Wendy Lawrence.',
            github: 'https://github.com/emilyahmad/the-freeze-feds',
            website: 'https://snowglobe.hackclub.com',
        },
        {
            name: 'Herricks Connected (& other volunteering)',
            images: 'projectphotos/volunteering',
            date: "August 2024 - June 2027",
            description: "On board of Herricks's biggest volunteer network, pairing high school volunteers with elementary schoolers for activities throughout the summertime. Volunteered 100+ hours during summer 2024, Public Relations during summer 2025, Co-Session Manager during summer 2026. Other volunteering include 300+ hours total from volunteering at Camp Invention and Hair We Share.",
            instagram: "https://instagram.com/herricksconnected",
        },
        {
            name: 'Herricks Coding Club',
            images: 'projectphotos/herrickscoding',
            date: 'September 2023 - June 2027',
            description: 'Joined Coding Club freshman year, participating in local coding competitions like the Cornell Coding Competition and hackathons. Secretary for 24-25 school year, Co-President for the 25-26 and 26-27 school years, turning our Coding Club into a Hack Club chapter.',
            instagram: "https://instagram.com/herrickscoding",
        },
        {
            name: "Herricks STEM Club",
            images: 'projectphotos/stem',
            date: 'September 2023 - June 2027',
            description: 'Joined STEM Club freshman year, participated in STEM challenges throughout the year. Became Secretary for 25-26 school year, helping run school\'s first Pi Day fundraiser event. Vice President for 26-27 school year.',
            instagram: "https://www.instagram.com/herricks.stem/"
        },
        {
            name: 'Track & Cross-Country',
            images: 'projectphotos/xctf',
            date: 'August 2023 - June 2027',
            description: 'Co-captain of the Herricks Cross-Country, Winter Track, and Spring Track teams during junior & senior year. 4 year member of all three varsity teams & county championship qualifier. 3rd at JC Green Half Marathon U18!',
            instagram: "https://instagram.com/herricksgirlstrack"
        },
        {
            name: 'Cold Spring Harbor Lab',
            images: 'projectphotos/cshl',
            date: 'July 2026 - March 2027',
            description: 'Research under mentorship at the Van Aelst Lab for the Partners for the Future program, researching chandelier cell connectivity in the brain',
            website: 'https://www.cshl.edu/education/partners-for-the-future/'
        },
        {
            name: 'Behavioral Research @Rutgers Qasim Lab',
            images: 'projectphotos/rutgers',
            date: 'June 2025 - November 2026',
            description: 'Researched memory intrusions in mood/memory disorders like PTSD, depression, and anxiety and how they are affected by brain stimulation, words, and emotion. Won Honors at JV LISEF, LISC, and SAAWA. Submitted to Regeneron STS. Chosen to compete in LISEF 2026-27.',
            website: 'https://sites.rutgers.edu/qasim-lab/'
        },
        {
            name: 'ETRE Girls TED-Ed Talk, Gen E, & Sunnie Reads Book Club',
            date: 'October 2026',
            images: 'projectphotos/etre',
            description: 'Gave a TED-Ed talk on social media algorithms & AI. Chosen for Gen E to share my work with Techfluences. Youth Advisory Board of Sunnie Reads Book Club to spread love for reading!',
            youtube: 'https://www.youtube.com/watch?v=T_2pZ5vc6i0',
        },
        {
            name: 'Sunbeam NYC',
            images: 'projectphotos/sunbeam',
            date: 'August 2026',
            description: 'Co-organized Sunbeam NYC, the NYC event of 36 different all-girls hackathons concurrently all over the world. We had ~50 girls attend for the 12 hour event and were sponsored by Jane Street, Chick-Fil-a, etc',
            website: 'https://sunbeam.hackclub.com/',
            instagram: 'https://www.instagram.com/haven.nyc.hackclub/',
        },
        {
            name: 'Polaris',
            images: 'projectphotos/polaris',
            date: 'August 2026',
            description: 'Co-organized the Toronto event of Horzions, a series of 6 hackathons in major cities around the world. 75+ teens aged 13-18 worked for 35 (or more) hours each on building technical projects to qualify for Polaris. Sponsored by Nokia, Susquehanna, University of Toronto, etc. Managed logistics involving website creation, hotel accomodation, venue search, sponsorships/funding, outreach.',
            website: 'https://horizons.hackclub.com/polaris',
            instagram: 'https://instagram.com/horizons.polaris'
        },
        {
            name: 'Academy of Finance Wall Street Masterclass',
            images: 'projectphotos/academyoffinance',
            date: 'June - July 2026',
            description: 'Received a $3-4K scholarship to attend the Wall St. Masterclass free of cost, placed 3rd in my cohort (4th overall) in the $1M Stock Portfolio Simulation Challenge. Learned about finance and trading from professionals, toured Bloomberg and the NYSE',
            website: 'https://theacademyoffinance.org/'
        },
        {
            name: 'Dreemoji (Sleepover)',
            images: 'projectphotos/dreemoji',
            description: 'Attended Sleepover, an all-girls hackathon in Chicago, and made Dreemoji, an emoji-charades game, winning 3rd place.',
            date: 'April 2026',
            github: 'https://github.com/dasadishree/sleepover',
            website: 'https://sleepover.hackclub.com/'
        },
        {
            name: 'Campfire Long Island',
            images: 'projectphotos/campfireLI',
            description: '',
            date: 'February 2026',
            website: 'https://www.instagram.com/campfire.longisland/'
        },
        {
            name: 'Smonsters (Campfire Flagship)',
            images: 'projectphotos/smonsters',
            description: 'A karaoke game with a twist! Won Best Plot Twist at Campfire Flagship, a hackathon in LA (and got to meet techjoyce!)',
            date: 'February 2026',
            github: 'https://github.com/giragon6/smonsters',
            website: 'https://flagship.campfire.hackclub.com/'
        },
        {
            name: 'Stampd (& HackMHS)',
            images: 'projectphotos/stampd',
            date: 'May 2025 - Dec 2025',
            description: 'Created a digital loyalty card platform during a hackathon (HackMHS) in May 2025, Later expanded on this project, turning it into an app and presenting at Google\'s Winter Showcase.',
            github: 'https://github.com/emma-w1/Stampd',
        },
        {
            name: 'Google Code Next & Launch',
            images: 'projectphotos/google',
            date: 'September 2024 - December 2025',
            description: 'Selected for Google Code Next, an after-school program where I learned technical skills through workshops, and attended Launch, their summer program where I co-developed PetalPal, a smartpot!',
            website: 'https://blog.google/intl/en-ca/company-news/outreach-initiatives/code-next-connect/'
        },
        {
            name: 'Sustainabite (New York Junior Academy of Sciences)',
            images: 'projectphotos/sustainabite',
            date: 'March 2025 - December 2025',
            description: 'Led an international team to solve global issues through research and project development. Created a solution targeting air quality through alternative building materials in spring 2025. Created an app called Sustainabite targeting food waste and insecurity, honored Project of Distinction in Fall 2025.',
            github: 'https://github.com/dasadishree/sustainabite',
            website: 'https://www.nyas.org/learning/high-school-research-programs/the-junior-academy/'
        },
        {
            name: 'Parthenon',
            images: 'projectphotos/parthenon',
            description: 'Helped organize the largest high school hackathon for girls and gender minorities in the world with 100+ girls from 13+ countries, held at Duolingo HQ. Helped mostly with outreach to women-in-tech mentors for project demos.',
            date: 'November 2025',
            website: 'https://parthenon.hackclub.com/'
        },
        {
            name: 'Soliss (PennApps 2025)',
            images: 'projectphotos/pennapps',
            date: 'September 2025',
            description: 'Attended PennApps 2025 and made Soliss, a wearable UV-detecting shirt connected to an app for sun safety.',
            github: 'https://github.com/emma-w1/PennApps',
            website: 'https://pennapps.com/'
        },
        {
            name: 'PetalPal',
            images: 'projectphotos/petalpal',
            date: 'July - August 2025',
            description: 'Attended Google Code Next Launch, a startup-accelerator adjacent summer program where I worked with others to make a smartpot product paired with a companion app called PetalPal. I mostly worked on app development using Swift, UI/UX design & branding.',
            github: 'https://github.com/22-Maya/PetalPal',
        },
        {
            name: 'AI Research @Georgia Tech Arriaga Lab',
            images: 'projectphotos/georgiatech',
            date: 'May 2025 - August 2025',
            description: 'Worked with Dr. Rosa Arriaga to research AI: specifically, the behavior of chatbots and resemblance to human behavior.',
            website: 'https://sites.google.com/view/riarriaga/lab'
        },
        {
            name: 'TeenHacks LI (& FlickFlow)',
            images: 'projectphotos/thli',
            date: 'January 2024 - June 2025',
            description: 'Attended TeenHacksLI 2024 (my first hackathon) and won People\'s Choice for our project FlickFlow (a project allowing you to scroll hands-free!). Joined the organizing team to organize two hackathons at Adelphi University in Jan 2025 and Jun 2025 with around 75 attendees total between the two.',
            github: 'https://github.com/dasadishree/teenhacksli2024-flickflow',
            website: 'https://www.teenhacksli.com/'
        },
        {
            name: 'Lookaluxe',
            images: 'projectphotos/lookaluxe',
            date: 'May - June 2025',
            description: 'After attending Google Code Next\'s Swift App Development & Machine Learning workshops/clubs, I made Lookaluxe, an app that scans pictures of luxury items and searches the web for affordable alternatives.',
            github: 'https://github.com/dasadishree/lookaluxe',
        },
        {
            name: 'Student Visionary @Leukemia & Lymphoma Society (now Blood Cancer United)',
            images: 'projectphotos/LLS',
            date: "August 2024 - March 2025",
            description: 'Led a team of ~10-15 as a Student Visionary of the Year Long Island to raise $10K+ for blood cancer advocacy. Created email campaigns, organized contacts, fundraisers, etc.',
            website: 'https://studentvisionaries.bloodcancerunited.org/'
        },
        {
            name: 'Planetopia (Ascend 2024)',
            images: 'projectphotos/ascend',
            date: 'November 2024',
            description: 'My very first Hack Club hackathon! Selected as 1/50 to be flown out to SpaceX HQ in LA for an all-girls hackathon, made a design-your-own-planet game.',
            website: 'https://ascend.hackclub.com/',
            github: 'https://github.com/dasadishree/ascend-planetopia',
        }
];

const projectPositions = [
    135, 136, 137, 138, 139,
    160, 161, 162, 163, 164, 
    185, 186, 187, 188, 189,
    210, 211, 212, 213, 214, 
    235, 236, 237, 238, 239,
];

export const projectsWithImages = projects.map((project, index) => {
    const folderName = project.images.split('/').pop() ?? '';
    const imageList = listImages(`projectphotos-web/${folderName}`);
    const thumbList = listImages(`projectphotos-thumbs/${folderName}`);
    const originals = listImages(project.images);
    const photos = imageList.length > 0 ? imageList : originals;
    const thumbs = thumbList.length > 0 ? thumbList : photos;

    const position = projectPositions[index];
    const color = ((position * 7 + Math.floor(position / 25) * 3) % 20) + 1;
    const slug = project.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    return {
        ...project,
        slug,
        tileColor: `var(--tile-${color})`,
        imageList: photos,
        thumbList: thumbs
    };
});