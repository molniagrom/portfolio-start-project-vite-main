import styled from "styled-components";
import {useSilkBackground} from "../hooks/useSilkBackground";

export const SiteBackground = () => {
    const {ref, ready, paused} = useSilkBackground();

    return (
        <Silk aria-hidden="true" data-paused={paused}>
            <Surface ref={ref} $ready={ready}/>
        </Silk>
    );
};

const Silk = styled.div`
    position: fixed;
    inset: 0;
    z-index: -2;
    overflow: hidden;
    pointer-events: none;
    background-color: #171c2a;
    background-image: repeating-linear-gradient(115deg, transparent 0%, rgba(70, 94, 158, 0.18) 13%, rgba(120, 147, 212, 0.25) 17%, transparent 28%);

    :root[data-theme='light'] & {
        background-color: #eef2f9;
    }
`;

const Surface = styled.canvas<{$ready: boolean}>`
    display: block;
    width: 100%;
    height: 100%;
    opacity: ${props => props.$ready ? 1 : 0};
`;
