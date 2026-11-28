export type ProjectItem = {
    id: number;
    titleKey: string;
    summaryKey: string;
    stack: string[];
    roleKey?: string;
    storybookUrl?: string;
    contributionKey?: string;
    resultKey?: string;
    image: string;
    imageAlt: string;
    type: ProjectType[];
    demoUrl: string;
    codeUrl: string;
};

export type ProjectType = "Pet Project" | "Teamwork" | "Commercial";

export type SocialLink = {
    label: string;
    href: string;
    iconId: string;
    mobileIconId?: string;
};

export const socialLinks: SocialLink[] = [
    {
        label: "Instagram",
        href: "https://www.instagram.com/groza_frontend_dev?igsh=MXJubzl0Mjdma3Rleg==",
        iconId: "instagramColor",
        mobileIconId: "instagramWhite",
    },
    {
        label: "WhatsApp",
        href: "https://wa.me/qr/7T2JGFMTO6YZB1",
        iconId: "whatsappColor",
        mobileIconId: "whatsappWhite",
    },
    {
        label: "Telegram",
        href: "https://t.me/MolniaG24",
        iconId: "telegramColor",
        mobileIconId: "telegramWhite",
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/alina-groza-655422354/",
        iconId: "linkedinColor",
        mobileIconId: "linkedinWhite",
    },
    {
        label: "GitHub",
        href: "https://github.com/molniagrom",
        iconId: "githubColor",
        mobileIconId: "githubWhite",
    },
];

const projectItems: ProjectItem[] = [
    {
        id: 1,
        titleKey: "projects.myKinopoisk",
        summaryKey: "projectDetails.myKinopoisk.summary",
        contributionKey: "projectDetails.myKinopoisk.contribution",
        resultKey: "projectDetails.myKinopoisk.result",
        stack: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "React Router", "Zod", "Material UI"],
        image: "/projects/kinopoisk.jpg",
        imageAlt: "Preview of the My Kinopoisk movie app",
        type: ["Pet Project"],
        demoUrl: "https://my-kinopoisk-mauve.vercel.app/",
        codeUrl: "https://github.com/molniagrom/my_kinopoisk",
    },
    {
        id: 2,
        titleKey: "projects.rickAndMorty",
        summaryKey: "projectDetails.rickAndMorty.summary",
        contributionKey: "projectDetails.rickAndMorty.contribution",
        resultKey: "projectDetails.rickAndMorty.result",
        storybookUrl: "https://github.com/molniagrom/next-app_rick_and_morty/blob/master/components/CharacterCard/CharacterCard.stories.tsx",
        stack: ["Next.js", "React", "TypeScript", "React Context", "React Hook Form", "Zod", "Storybook", "SCSS Modules"],
        image: "/projects/rick-and-morty.jpg",
        imageAlt: "Preview of the Rick and Morty explorer app",
        type: ["Pet Project"],
        demoUrl: "https://next-app-rick-and-morty-five.vercel.app/",
        codeUrl: "https://github.com/molniagrom/next-app_rick_and_morty",
    },
    {
        id: 3,
        titleKey: "projects.todolist",
        summaryKey: "projectDetails.todolist.summary",
        contributionKey: "projectDetails.todolist.contribution",
        resultKey: "projectDetails.todolist.result",
        stack: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "dnd-kit", "Material UI", "React Hook Form", "Zod", "CSS Modules"],
        image: "/projects/todolist.jpg",
        imageAlt: "Preview of the Todolist 01 application",
        type: ["Pet Project"],
        demoUrl: "https://todolist-01-eight.vercel.app/login",
        codeUrl: "https://github.com/molniagrom/todolist-01",
    },
    {
        id: 4,
        titleKey: "projects.musicFun",
        summaryKey: "projectDetails.musicFun.summary",
        contributionKey: "projectDetails.musicFun.contribution",
        resultKey: "projectDetails.musicFun.result",
        stack: ["React", "TypeScript", "TanStack Query", "TanStack Router", "React Context", "CSS Modules"],
        image: "/projects/music-fun.jpg",
        imageAlt: "Preview of the Music Fun app with Tanstack Query",
        type: ["Pet Project"],
        demoUrl: "https://musicfuntanstack-query.vercel.app/",
        codeUrl: "https://github.com/molniagrom/tanstack-query-example",
    },
    {
        id: 5,
        titleKey: "projects.starlions",
        roleKey: "projectDetails.starlions.role",
        summaryKey: "projectDetails.starlions.summary",
        storybookUrl: "https://github.com/starloinsfront/starlions/blob/main/src/common/components/Button/Button.stories.tsx",
        contributionKey: "projectDetails.starlions.contribution",
        resultKey: "projectDetails.starlions.result",
        stack: ["Next.js", "React", "TypeScript", "TanStack Query", "React Hook Form", "Zod", "Storybook"],
        image: "/projects/starlions.png",
        imageAlt: "Starlions user profile with a photo gallery",
        type: ["Teamwork"],
        demoUrl: "https://starlionstech.org/",
        codeUrl: "https://github.com/starloinsfront/starlions",
    },
    {
        id: 6,
        titleKey: "projects.getTogether",
        summaryKey: "projectDetails.getTogether.summary",
        contributionKey: "projectDetails.getTogether.contribution",
        resultKey: "projectDetails.getTogether.result",
        stack: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "Socket.IO", "Firebase Authentication"],
        image: "/projects/get-together.jpg",
        imageAlt: "Preview of the Get Together meetings platform",
        type: ["Teamwork", "Commercial"],
        demoUrl: "https://minglehub.eu/",
        codeUrl: "https://github.com/vmccnc/meetings-web-react",
    },
];

const projectPriority = (project: ProjectItem) => project.type.includes("Commercial") ? 0 : project.type.includes("Teamwork") ? 1 : 2;

export const projects = [...projectItems].sort((a, b) => projectPriority(a) - projectPriority(b));

export const professionalLinks = [
    {label: "Telegram", href: "https://t.me/MolniaG24"},
    {label: "GitHub", href: "https://github.com/molniagrom"},
    {label: "LinkedIn", href: "https://www.linkedin.com/in/alina-groza-655422354/"},
];

export const projectFilters: ProjectType[] = ["Pet Project", "Teamwork", "Commercial"];

export const contactDetails = {
    location: "Chișinău, Moldova",
    email: "mgrom250@gmail.com",
    resumeUrls: {
        en: "/en_cv_alina-groza.pdf",
        ru: "/ru_cv_alina-groza.pdf",
    } as Partial<Record<"en" | "ru", string>>,
};
