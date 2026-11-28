import {useRef, useState} from "react";
import styled from "styled-components";
import {Card} from "./card/Card";
import {Button} from "../../../components/Button/Button";
import {theme} from "../../../styles/Theme";
import {Container} from "../../../components/Container";
import dots from "../../../image/Dots.svg";
import {circle} from "../../../image/svgDataFormat.ts";
import {AnimatePresence, motion} from "framer-motion";
import {ScrollReveal} from "../../../components/ScrollReveal";
import {projects, ProjectType} from "../../../data/portfolioData.ts";
import {useParallax} from "../../../hooks/useParallax";
import {useTranslation} from "react-i18next";

export const Projects = (): JSX.Element => {
    const {t} = useTranslation();
    const [currentFilterStatus, setCurrentFilterStatus] = useState<ProjectType | null>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const titleParallax = useParallax(titleRef, {speed: 0.1});

    const filterKeys: {key: ProjectType; label: string}[] = [
        {key: "Pet Project", label: t("filters.petProject")},
        {key: "Teamwork", label: t("filters.teamwork")},
        {key: "Commercial", label: t("filters.commercial")},
    ];

    const changeFilterStatus = (value: ProjectType): void => {
        setCurrentFilterStatus(value);
    };

    const clearFilters = (): void => {
        setCurrentFilterStatus(null);
    };

    const filteredWorks = currentFilterStatus
        ? projects.filter((project) => project.type.includes(currentFilterStatus))
        : projects;

    return (
        <StyledProjects id="projects">
            <Container maxWidth={"1240px"} padding={"0 15px"}>
                <motion.div style={titleParallax.style}>
                    <ScrollReveal>
                        <TitleProject ref={titleRef}>{t("projects.title")}</TitleProject>
                    </ScrollReveal>
                </motion.div>
                <ScrollReveal delay={0.08}>
                <List className="category-tabs">
                    {filterKeys.map((item) => (
                        <ListItem key={item.key}>
                            <Button
                                $adaptiveProject
                                $isClicked={currentFilterStatus === item.key}
                                aria-pressed={currentFilterStatus === item.key}
                                onClick={(): void => {
                                    changeFilterStatus(item.key);
                                }}
                                border={`${theme.colors.border} 3px solid`}
                                $borderRadius={"67px"}
                                padding={"7px 40px"}
                            >
                                <span>
                                    {item.label}
                                </span>
                            </Button>
                        </ListItem>
                    ))}
                    <ListItem>
                        <Button
                            $adaptiveProject
                            $isClicked={currentFilterStatus === null}
                            aria-pressed={currentFilterStatus === null}
                            onClick={clearFilters}
                            border={`${theme.colors.border} 3px solid`}
                            $borderRadius={"67px"}
                            padding={"7px 40px"}
                        >
                            <span>
                                {t("projects.clearFilters")}
                            </span>
                        </Button>
                    </ListItem>
                </List>
                </ScrollReveal>
                <ScrollWrapper>
                    <GreedWrapper>
                        <AnimatePresence>
                            {filteredWorks.map((item) => (
                                <ScrollReveal key={item.id} layout stagger={0.08} style={{height: "100%"}}>
                                    <Card
                                        project={item}
                                    />
                                </ScrollReveal>
                            ))}
                        </AnimatePresence>
                    </GreedWrapper>
                </ScrollWrapper>
            </Container>
        </StyledProjects>
    );
};

const StyledProjects = styled.section`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding-bottom: 80px;

    @media screen and ${theme.media.tablet} {
        padding-bottom: 82px;
    }
`;

const TitleProject = styled.h2`
    font-weight: 600;
    font-size: 32px;
    line-height: 136%;
    padding-bottom: 5px;
    text-align: center;
    position: relative;

    &::after {
        content: "";
        display: inline-block;
        width: 20px;
        height: 20px;
        background-image: url("data:image/svg+xml;utf8,${circle}");
        background-position: center;
        background-size: cover;
        background-repeat: no-repeat;
        position: absolute;
        bottom: -20px;
        left: 50%;
        transform: translateX(-50%);
    }
`;

const List = styled.ul`
    display: grid;
    grid-template-columns: repeat(4, minmax(120px, 1fr));
    grid-auto-rows: minmax(42px, auto);
    row-gap: 30px;
    column-gap: 2vw;
    list-style: none;
    padding-top: 34px;
    justify-content: center;
    width: 100%;
    padding-bottom: 55px;

    @media screen and ${theme.media.tablet} {
        padding: 64px 0 62px 0;
    }

    @media screen and ${theme.media.mobile} {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
        justify-content: center;
        padding: 42px 0 38px 0;
    }

    li button {
        width: 100%;
        font-family: inherit;
        font-size: 16px;
        line-height: 1.4;
        color: ${theme.colors.primaryFont};
    }

    @media screen and ${theme.media.mobile} {
        li button {
            font-size: 14px;
            padding: 7px 20px;
        }
    }
`;

const ListItem = styled.li``;

const ScrollWrapper = styled.div`
    width: 100%;
    box-sizing: border-box;
    position: relative;

    @media screen and ${theme.media.tablet} {
        margin: 0 auto;
    }

    &::before {
        @media screen and ${theme.media.tablet} {
            display: none;
        }
        content: "";
        position: absolute;
        top: -150px;
        left: 25px;
        width: 413px;
        height: 505px;
        background: url(${dots}) no-repeat;
        background-size: contain;
        z-index: -1;
    }
`;

const GreedWrapper = styled.div`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: auto;
    justify-content: center;
    gap: 45px 38px;

    @media screen and ${theme.media.tablet} {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media screen and ${theme.media.mobile} {
        gap: 24px 16px;
        grid-template-columns: 1fr;
    }
`;
