import me from "../../../../public/new_me2.jpg";
import styled, {keyframes} from "styled-components";
import {motion} from "framer-motion";
import {Container} from "../../../components/Container.ts";
import {theme} from "../../../styles/Theme.ts";
import {useTranslation, Trans} from "react-i18next";
import {ScrollReveal} from "../../../components/ScrollReveal";
import {useDotSpotlight} from "../../../hooks/useDotSpotlight";

export const AboutMe = () => {
    const {t} = useTranslation();
    const {ref, glowStyle} = useDotSpotlight();
    return (
        <AboutMeStyled id="about" ref={ref}>
            <DotGlow aria-hidden="true" style={glowStyle}/>
            <AmbientSpots aria-hidden="true"><span/><span/></AmbientSpots>
            <Container $aboutMeAdaptive padding={"80px 42px 80px 42px"}>
                <Layout>
                    <TextColumn>
                        <InfoCard>
                            <NameAboutMe><Trans i18nKey="about.name" components={{1: <span/>}}/></NameAboutMe>
                            <Bio>
                                {t("about.bio")}
                            </Bio>
                            <Details>
                                <DetailsInfo>
                                    <DetailBlock>
                                        <DetailTitle>{t("about.education")}</DetailTitle>
                                        <DetailText>{t("about.educationText")}</DetailText>
                                    </DetailBlock>
                                    <DetailBlock>
                                        <DetailTitle>{t("about.languages")}</DetailTitle>
                                        <DetailText>{t("about.langRu")}</DetailText>
                                        <DetailText>{t("about.langEn")}</DetailText>
                                    </DetailBlock>
                                </DetailsInfo>
                                <DetailsPhoto>
                                    <DetailsMeImage
                                        src={me}
                                        alt="Portrait of Alina Groza"
                                    />
                                </DetailsPhoto>
                            </Details>
                        </InfoCard>
                    </TextColumn>
                    <PhotoColumn delay={0.12}>
                        <StyledMeImage
                            src={me}
                            alt="Portrait of Alina Groza"
                        />
                    </PhotoColumn>
                </Layout>
            </Container>
        </AboutMeStyled>
    );
};

const AboutMeStyled = styled.section`
    position: relative;
    isolation: isolate;
    overflow: hidden;
    background-color: ${theme.colors.secondaryFont};

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        background-image: radial-gradient(circle, ${theme.colors.accent} 1.3px, transparent 1.6px);
        background-size: 36px 36px;
        opacity: 0.14;

        @media screen and ${theme.media.tablet} {
            display: none;
        }
    }
`;

const DotGlow = styled(motion.div)`
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-image: radial-gradient(circle, ${theme.colors.white} 1.8px, transparent 2.2px);
    background-size: 36px 36px;

    @media screen and ${theme.media.tablet}, (prefers-reduced-motion: reduce) {
        display: none;
    }
`;

const drift = keyframes`
    from { transform: translate3d(0, 0, 0) scale(1); }
    to { transform: translate3d(8%, 10%, 0) scale(1.08); }
`;

const AmbientSpots = styled.div`
    display: none;
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    pointer-events: none;

    @media screen and ${theme.media.tablet} {
        display: block;
    }

    span {
        position: absolute;
        width: clamp(280px, 65vw, 600px);
        aspect-ratio: 1;
        border-radius: 50%;
        animation: ${drift} 18s ease-in-out infinite alternate;
    }

    span:first-child {
        top: -8%;
        left: -20%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.45), transparent 70%);
    }

    span:last-child {
        right: -20%;
        bottom: -5%;
        background: radial-gradient(circle, rgba(33, 87, 242, 0.18), transparent 70%);
        animation-duration: 23s;
        animation-direction: alternate-reverse;
    }

    @media (prefers-reduced-motion: reduce) {
        span { animation: none; }
    }
`;

const Layout = styled.div`
    display: flex;
    align-items: flex-end;
    gap: 40px;

    @media screen and ${theme.media.tablet} {
        flex-direction: column;
        align-items: center;
    }
`;

const PhotoColumn = styled(ScrollReveal)`
    flex-shrink: 0;

    @media screen and ${theme.media.tablet} {
        display: none;
    }
`;

const StyledMeImage = styled.img`
    height: 650px;
    width: auto;
    max-width: 100%;
    object-fit: contain;
    border: 2px solid ${theme.colors.aboutBorder};
    border-radius: 24px;

    @media screen and ${theme.media.tablet} {
        height: 450px;
    }

    @media screen and ${theme.media.mobile} {
        height: 320px;
        border-radius: 16px;
    }
`;

const DetailsMeImage = styled.img`
    height: 220px;
    width: auto;
    max-width: 100%;
    object-fit: contain;
    border: 2px solid ${theme.colors.aboutBorder};
    border-radius: 16px;
`;

const TextColumn = styled(ScrollReveal)`
    flex: 1;
    display: flex;

    @media screen and ${theme.media.tablet} {
        width: 100%;
        justify-content: center;
    }
`;

const InfoCard = styled.div`
    display: flex;
    flex-direction: column;
    max-width: 536px;
    padding: 30px 30px 40px 40px;
    color: ${theme.colors.colorForAboutMe};
    backdrop-filter: blur(20px);
    background: ${theme.colors.aboutGradient};
    border-radius: 100px 0 100px 0;
    border: 2px solid ${theme.colors.aboutBorder};

    @media screen and ${theme.media.tablet} {
        max-width: 100%;
    }

    @media screen and ${theme.media.mobile} {
        max-width: 100%;
        padding: 30px 16px 30px 30px;
        border-radius: 60px 0 60px 0;
    }
`;

const NameAboutMe = styled.h2`
    font-weight: 700;
    font-size: 60px;
    line-height: 136%;
    color: ${theme.colors.tertiaryBg};
    padding-bottom: 16px;

    span {
        color: ${theme.colors.accent};
    }

    @media screen and ${theme.media.mobile} {
        font-size: 32px;
        padding-bottom: 12px;
    }
`;

const Bio = styled.p`
    font-size: 18px;
    line-height: 160%;
    font-weight: 400;

    @media screen and ${theme.media.mobile} {
        font-size: 14px;
    }
`;

const Details = styled.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-top: 20px;
    padding-top: 18px;
    border-top: 1px solid ${theme.colors.aboutBorder};

    @media screen and ${theme.media.tablet} {
        flex-direction: row;
        align-items: flex-start;
        gap: 24px;
    }

    @media screen and ${theme.media.mobile} {
        flex-direction: column;
        gap: 14px;
    }
`;

const DetailsInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 14px;
`;

const DetailsPhoto = styled.div`
    display: none;

    @media screen and ${theme.media.tablet} {
        display: block;
        flex-shrink: 0;
    }

    @media screen and ${theme.media.mobile} {
        display: none;
    }
`;

const DetailBlock = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`;

const DetailTitle = styled.h3`
    font-weight: 700;
    font-size: 15px;
    color: ${theme.colors.tertiaryBg};
    text-transform: uppercase;
    letter-spacing: 0.5px;
`;

const DetailText = styled.p`
    font-size: 15px;
    line-height: 150%;
    font-weight: 400;
`;
