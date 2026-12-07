import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

export const Section = styled.section`
  position: relative;
  padding: ${({ $compact }) =>
    $compact ? 'clamp(38px, 7vw, 64px) 0' : 'clamp(56px, 9vw, 104px) 0'};
  background: ${({ $tone }) =>
    $tone === 'dark'
      ? `linear-gradient(180deg, ${theme.colors.forest} 0%, ${theme.colors.forestSoft} 100%)`
      : $tone === 'sand'
        ? theme.colors.sand
        : theme.colors.white};
  color: ${({ $tone }) => ($tone === 'dark' ? 'rgba(247, 244, 237, 0.82)' : theme.colors.body)};

  h1, h2, h3, h4 {
    color: ${({ $tone }) => ($tone === 'dark' ? theme.colors.sand : theme.colors.forest)};
  }
`

export const Container = styled.div`
  width: 100%;
  max-width: ${theme.layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${theme.layout.gutter};
`

export const SectionHead = styled.header`
  max-width: 680px;
  margin: 0 auto clamp(28px, 5vw, 52px);
  text-align: center;
`

export const SectionKicker = styled.p`
  margin: 0 0 12px;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: ${theme.colors.gold};

  &::before,
  &::after {
    content: '';
    display: inline-block;
    width: 28px;
    height: 1px;
    margin: 0 10px 4px;
    background: currentColor;
    opacity: 0.6;
  }
`

export const SectionTitle = styled.h2`
  margin: 0 0 14px;
  text-wrap: balance;
`

export const SectionText = styled.p`
  margin: 0 auto;
  max-width: 58ch;
  font-size: clamp(0.93rem, 2.4vw, 1.03rem);
  line-height: 1.75;
  color: ${({ $tone }) => ($tone === 'dark' ? 'rgba(247, 244, 237, 0.75)' : theme.colors.body)};
  text-wrap: pretty;
`

export const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  border-radius: ${theme.radii.lg};
  overflow: hidden;
  box-shadow: ${theme.shadows.soft};
  transition: transform ${theme.motion.base}, box-shadow ${theme.motion.base}, border-color ${theme.motion.base};

  &:hover {
    transform: translateY(-4px);
    border-color: ${theme.colors.goldSoft};
    box-shadow: ${theme.shadows.medium};
  }
`

export const CardBody = styled.div`
  padding: clamp(20px, 3.4vw, 30px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
`

export const GridAuto = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(14px, 2.4vw, 24px);

  ${({ $min }) => media.sm} {
    grid-template-columns: repeat(auto-fit, minmax(${({ $min }) => $min || '240px'}, 1fr));
  }
`

export const Divider = styled.hr`
  width: 60px;
  height: 1px;
  margin: 22px auto;
  border: 0;
  background: ${theme.colors.gold};
  opacity: 0.55;
`

export const Prose = styled.div`
  max-width: 70ch;
  margin: 0 auto;

  p {
    font-size: clamp(0.94rem, 2.4vw, 1.02rem);
    line-height: 1.8;
  }

  strong {
    color: ${theme.colors.forest};
  }
`
