import styled from "styled-components";
import {Icon} from "../../../components/icon/Icon.tsx";
import {Container} from "../../../components/Container.ts";
import {theme} from "../../../styles/Theme.ts";
import {useRef} from "react";
import {motion} from "framer-motion";
import {useParallax} from "../../../hooks/useParallax";
import {useTranslation} from "react-i18next";
import {ScrollReveal} from "../../../components/ScrollReveal";

type ExistingTech = {
    type: "sprite";
    name: string;
    iconId: string;
    viewBox?: string;
    svgProps?: {
        viewBox?: string;
        width?: string;
        height?: string;
    };
};

type NewTech = {
    type: "image";
    name: string;
    src: string;
    color?: string;
};

type TechItem = ExistingTech | NewTech;

const techItems: TechItem[] = [
    {type: "sprite", name: "HTML", iconId: "html", viewBox: "0 0 150 150"},
    {type: "sprite", name: "CSS", iconId: "css", viewBox: "0 0 150 150"},
    {type: "sprite", name: "React", iconId: "react", viewBox: "0 0 300 300"},
    {type: "sprite", name: "JavaScript", iconId: "js", viewBox: "0 0 140 140"},
    {type: "sprite", name: "Git", iconId: "git", viewBox: "0 0 150 150"},
    {type: "image", name: "TypeScript", src: "/tech/typescript.svg"},
    {type: "image", name: "Redux Toolkit", src: "/tech/redux-toolkit.svg"},
    {type: "image", name: "Next.js", src: "/tech/nextjs.svg", color: "var(--color-primaryFont)"},
    {type: "image", name: "React Query", src: "/tech/react-query.svg", color: "var(--color-primaryFont)"},
    {type: "image", name: "Storybook", src: "/tech/storybook.svg", color: "#FF4785"},
    {type: "image", name: "Socket.IO", src: "/tech/socketdotio.svg", color: "var(--color-primaryFont)"},
];

const technologyLinks: Record<string, string> = {
    "GitHub": "https://github.com/",
    "HTML": "https://developer.mozilla.org/en-US/docs/Web/HTML",
    "CSS": "https://developer.mozilla.org/en-US/docs/Web/CSS",
    "SCSS": "https://sass-lang.com/",
    "WebStorm": "https://www.jetbrains.com/webstorm/",
    "VS Code": "https://code.visualstudio.com/",
    "React": "https://react.dev/",
    "JavaScript": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    "Git": "https://git-scm.com/",
    "Styled Components": "https://styled-components.com/",
    "TypeScript": "https://www.typescriptlang.org/",
    "Redux Toolkit": "https://redux-toolkit.js.org/",
    "Next.js": "https://nextjs.org/",
    "React Query": "https://tanstack.com/query/latest",
    "Storybook": "https://storybook.js.org/",
    "Material UI": "https://mui.com/",
    "React Router": "https://reactrouter.com/",
    "pnpm": "https://pnpm.io/",
    "npm": "https://www.npmjs.com/",
    "Socket": "https://socket.dev/",
    "Socket.IO": "https://socket.io/",
    "Jira": "https://www.atlassian.com/software/jira",
    "ClickUp": "https://clickup.com/",
    "Figma": "https://www.figma.com/",
};

export const MyStack = () => {
    const {t} = useTranslation();
    const titleRef = useRef<HTMLDivElement>(null);
    const titleParallax = useParallax(titleRef, {speed: 0.05});

    return (
        <MyStackStyled>
            <Container padding={"0px 20px"}>
                <motion.div style={titleParallax.style}>
                    <ScrollReveal>
                    <ContentText ref={titleRef}>
                        <h2>{t("stack.title")}</h2>
                        <p>{t("stack.subtitle")}</p>
                    </ContentText>
                    </ScrollReveal>
                </motion.div>
            </Container>
            <ContentSvg>
                {techItems.map((tech) => (
                    <ScrollReveal key={tech.name} stagger={0.06}>
                    <TechLink
                        href={technologyLinks[tech.name]}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Visit ${tech.name} official website`}
                        title={tech.name}
                    >
                        <TechCard>
                            {tech.type === "sprite" ? (
                                <Icon
                                    width={tech.svgProps?.width || "100%"}
                                    height={tech.svgProps?.height || "100%"}
                                    viewBox={tech.svgProps?.viewBox || tech.viewBox}
                                    iconId={tech.iconId}
                                />
                            ) : tech.color ? (
                                <TechLogoMask $src={tech.src} $color={tech.color} role="img"
                                               aria-label={`${tech.name} logo`} />
                            ) : (
                                <TechImage src={tech.src} alt={`${tech.name} logo`} />
                            )}
                        </TechCard>
                    </TechLink>
                    </ScrollReveal>
                ))}
            </ContentSvg>
        </MyStackStyled>

    );
};

const MyStackStyled = styled.section`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: transparent;
    color: ${theme.colors.primaryFont};
    gap: 40px;
    padding: 60px 0;

    @media screen and ${theme.media.mobile} {
        padding: 60px 0 60px 0;
        gap: 40px;
    }
`

const ContentText = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 16px;

    @media screen and ${theme.media.tablet}{
        gap: 30px;
    }

    h2 {
        font-weight: 700;
        font-size: 32px;
        line-height: 1.2;
        text-align: center;

        @media screen and ${theme.media.tablet}{
            font-weight: 600;
            font-size: 33px;
        }
    }

    p {
        font-weight: 400;
        font-size: 20px;
        line-height: 1.5;
        text-align: center;

        @media screen and ${theme.media.tablet}{
            font-weight: 300;
            font-size: 23px;
        }
    }
`

const ContentSvg = styled.div`
    --tech-icon-size: clamp(56px, 4vw, 76px);
    display: flex;
    width: min(1800px, calc(100% - 64px));
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 32px;
    padding: 16px 0;

    @media screen and (max-width: 1200px) {
        justify-content: center;
    }

    @media screen and ${theme.media.mobile} {
        width: calc(100% - 40px);
        gap: 24px;
    }
`;

const TechCard = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--tech-icon-size);
    height: var(--tech-icon-size);
`;

const TechLink = styled.a`
    color: inherit;
    text-decoration: none;
    border-radius: 12px;
    transition: transform 180ms ease;

    &:hover {
        transform: scale(1.06);
    }

    &:focus-visible {
        outline: 2px solid ${theme.colors.accent};
        outline-offset: 6px;
    }
`

const TechImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: contain;
`

const TechLogoMask = styled.div<{$src: string; $color: string}>`
    width: 100%;
    height: 100%;
    background-color: ${({$color}) => $color};
    mask: url("${({$src}) => $src}") center / contain no-repeat;
    -webkit-mask: url("${({$src}) => $src}") center / contain no-repeat;
`
