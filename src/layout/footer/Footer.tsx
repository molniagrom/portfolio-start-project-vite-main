// import React from 'react';
import styled from "styled-components";
import {Container} from "../../components/Container.ts";
import {FlexWrapper} from "../../components/wrappers/FlexWrapper.tsx";
import {theme} from "../../styles/Theme.ts";
import {wave} from "../../image/svgDataFormat.ts";
import {useTranslation} from "react-i18next";
import {ScrollReveal} from "../../components/ScrollReveal";

export const Footer = () => {
    const {t} = useTranslation();
    return (
        <StyledFooter>
            <Container $adaptFooter padding={"80px 0px 73px 0px"}>
                <ScrollReveal>
                <FlexWrapper direction="column" justify={"center"} $alignItems={"center"}>
                    <Title>{t("footer.codedBy")}</Title>
                    <SubTittle>{t("footer.rights")} © {new Date().getFullYear()}</SubTittle>
                </FlexWrapper>
                </ScrollReveal>
            </Container>
        </StyledFooter>
    );
};

const StyledFooter = styled.footer`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-family: "Inter", sans-serif;
    background-image: url("data:image/svg+xml;utf8,${wave}");
    background-repeat: no-repeat;
    background-size: cover;
    min-height: 243px;

    @media screen and ${theme.media.tablet} {
        min-height: 152px;
    }

        h4 {
        margin: 0;
    }
`
const Title   = styled.h4`
    font-weight: 700;
    font-size: 16px;
`
const SubTittle   = styled.h4`
    font-weight: 400;
    font-size: 11px;
`
