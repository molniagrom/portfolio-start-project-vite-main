import styled from "styled-components";
import {useEffect, useId, useRef, useState} from "react";
import {createPortal} from "react-dom";
import {useTranslation} from "react-i18next";
import {ProjectItem} from "../../../../data/portfolioData";
import {theme} from "../../../../styles/Theme";

export const Card = ({project}: {project: ProjectItem}) => {
    const {t} = useTranslation();
    const categoryKeys = {Commercial: "commercial", Teamwork: "teamwork", "Pet Project": "petProject"};
    const [isDetailsOpen, setIsDetailsOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);

    const closeDetails = () => {
        setIsDetailsOpen(false);
        triggerRef.current?.focus();
    };

    return (
        <>
        <StyledCard>
            <PreviewFrame>
                <Preview src={project.image} alt={project.imageAlt} loading="lazy" width="640" height="400"/>
            </PreviewFrame>
            <Content>
                <Category>{project.type.map((type) => t(`filters.${categoryKeys[type]}`)).join(" · ")}</Category>
                <h3>{t(project.titleKey)}</h3>
                <DetailsLink ref={triggerRef} type="button" aria-haspopup="dialog" aria-label={`${t("projects.more")}: ${t(project.titleKey)}`} onClick={() => setIsDetailsOpen(true)}>
                    {t("projects.more")} ↗
                </DetailsLink>
                <ProjectActions project={project}/>
            </Content>
        </StyledCard>
        {isDetailsOpen && <ProjectModal project={project} onClose={closeDetails}/>}
        </>
    );
};

const ProjectActions = ({project}: {project: ProjectItem}) => {
    const {t} = useTranslation();
    return (
        <Actions>
            <a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`${t("projects.view")}: ${t(project.titleKey)}`}>{t("projects.view")} ↗</a>
            {project.codeUrl && <a href={project.codeUrl} target="_blank" rel="noreferrer" aria-label={`${t("projects.viewCode")}: ${t(project.titleKey)}`}>{t("projects.viewCode")}</a>}
        </Actions>
    );
};

const ProjectModal = ({project, onClose}: {project: ProjectItem; onClose: () => void}) => {
    const {t} = useTranslation();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    const closeModal = () => {
        dialogRef.current?.close();
        onClose();
    };

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        const dialog = dialogRef.current;
        dialog?.showModal();
        document.body.style.overflow = "hidden";
        return () => {
            if (dialog?.open) dialog.close();
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    return createPortal(
        <Modal
            ref={dialogRef}
            aria-labelledby={titleId}
            aria-modal="true"
            data-lenis-prevent
            onCancel={(event) => {
                event.preventDefault();
                closeModal();
            }}
            onClick={(event) => {
                if (event.target !== event.currentTarget) return;
                const bounds = event.currentTarget.getBoundingClientRect();
                if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeModal();
            }}
        >
            <CloseButton type="button" aria-label={t("projects.close")} onClick={closeModal}>×</CloseButton>
            <ModalLayout>
                <ModalPreviewFrame>
                    <Preview src={project.image} alt={project.imageAlt} width="640" height="400"/>
                </ModalPreviewFrame>
                <ModalContent>
                    <h2 id={titleId}>{t(project.titleKey)}</h2>
                    {project.contributionKey && <p>{t("projects.role")}: {t(project.roleKey ?? "main.title")}</p>}
                    <p>{t(project.summaryKey)}</p>
                    {project.contributionKey && <p><strong>{t("projects.contribution")}:</strong> {t(project.contributionKey)}</p>}
                    {project.resultKey && <p><strong>{t("projects.result")}:</strong> {t(project.resultKey)}</p>}
                    {project.stack.length > 0 && (
                        <Stack aria-label={t("projects.stack")}>
                            {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
                        </Stack>
                    )}
                    {project.storybookUrl && <Evidence href={project.storybookUrl} target="_blank" rel="noreferrer">{t("projects.storybookExample")} ↗</Evidence>}
                    <ProjectActions project={project}/>
                </ModalContent>
            </ModalLayout>
        </Modal>,
        document.body,
    );
};

const DetailsLink = styled.button`
    align-self: flex-start;
    padding: 8px 0;
    font: inherit;
    color: ${theme.colors.secondaryFont};
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
`;

const Modal = styled.dialog`
    position: fixed;
    inset: 0;
    margin: auto;
    padding: 0;
    width: min(1100px, calc(100% - 32px));
    max-width: none;
    max-height: calc(100dvh - 32px);
    overflow: auto;
    overscroll-behavior: contain;
    border: 1px solid ${theme.colors.border};
    border-radius: 24px;
    background: ${theme.colors.secondaryBg};
    color: ${theme.colors.primaryFont};

    &::backdrop {
        background: rgb(0 0 0 / 75%);
        backdrop-filter: blur(5px);
    }
`;

const ModalLayout = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);

    @media screen and (min-width: 578px) and ${theme.media.tablet} {
        display: flow-root;
        padding: 64px 24px 24px;
    }

    @media screen and ${theme.media.mobile} {
        grid-template-columns: minmax(0, 1fr);
    }
`;

const ModalContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-width: 0;
    padding: 64px 28px 28px;
    overflow-wrap: anywhere;

    h2 { font-size: 26px; line-height: 1.3; }
    p { font-size: 15px; line-height: 1.6; }

    @media screen and (min-width: 578px) and ${theme.media.tablet} {
        display: block;
        padding: 0;

        > * + * {
            margin-top: 16px;
        }
    }

    @media screen and ${theme.media.mobile} {
        padding: 24px 20px;
        h2 { font-size: 22px; }
    }
`;

const CloseButton = styled.button`
    position: sticky;
    top: 12px;
    left: calc(100% - 56px);
    display: block;
    width: 44px;
    height: 44px;
    margin-bottom: -44px;
    z-index: 1;
    border-radius: 50%;
    background: ${theme.colors.primaryBg};
    color: ${theme.colors.primaryFont};
    font-size: 30px;
    cursor: pointer;
`;

const StyledCard = styled.article`
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    border: 1px solid ${theme.colors.border};
    border-radius: 24px;
    background: ${theme.colors.secondaryBg};
    color: ${theme.colors.primaryFont};
`;

const PreviewFrame = styled.div`
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    align-self: start;
`;

const ModalPreviewFrame = styled(PreviewFrame)`
    align-self: center;

    @media screen and (min-width: 578px) and ${theme.media.tablet} {
        float: left;
        width: calc(50% - 12px);
        margin: 0 24px 16px 0;
    }

    @media screen and ${theme.media.mobile} {
        align-self: start;
    }
`;

const Preview = styled.img`
    display: block;
    width: 101.5%;
    max-width: none;
    height: 101.5%;
    object-fit: cover;
    object-position: top left;
    background: #fff;
`;

const Content = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 16px;
    padding: 24px;

    h3 { font-size: 22px; line-height: 1.3; }
    p { font-size: 15px; line-height: 1.6; }
`;

const Category = styled.p`
    color: ${theme.colors.secondaryFont};
    font-weight: 600;
`;

const Stack = styled.ul`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;

    li {
        padding: 5px 10px;
        border: 1px solid ${theme.colors.border};
        border-radius: 8px;
        font-size: 12px;
    }
`;

const Actions = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 20px;
    margin-top: auto;
    padding-top: 8px;

    a { color: ${theme.colors.primaryFont}; font-weight: 600; }
    a:first-child { color: ${theme.colors.white}; background: ${theme.colors.accent}; padding: 10px 16px; border-radius: 10px; }
    a + a { text-decoration: underline; text-underline-offset: 4px; }
`;

const Evidence = styled.a`
    color: ${theme.colors.primaryFont};
    font-size: 14px;
    text-decoration: underline;
    text-underline-offset: 4px;
`;
