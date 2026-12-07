import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { theme } from '../styles/theme.jsx'

const baseButton = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px 28px;
  border-radius: ${theme.radii.pill};
  font-family: ${theme.fonts.body};
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  line-height: 1;
  transition: transform ${theme.motion.fast}, box-shadow ${theme.motion.fast},
    background ${theme.motion.fast}, color ${theme.motion.fast}, border-color ${theme.motion.fast};
  cursor: pointer;
  will-change: transform;

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`

export const Button = styled(Link)`
  ${baseButton}
  background: ${({ $variant }) =>
    $variant === 'ghost' ? 'transparent' : `linear-gradient(120deg, ${theme.colors.gold}, #b8974f)`};
  color: ${({ $variant }) => ($variant === 'ghost' ? theme.colors.sand : theme.colors.forest)} !important;
  border: 1px solid
    ${({ $variant }) => ($variant === 'ghost' ? 'rgba(247, 244, 237, 0.45)' : 'transparent')};
  box-shadow: ${({ $variant }) =>
    $variant === 'ghost' ? 'none' : '0 18px 34px -18px rgba(200, 169, 106, 0.95)'};

  &:hover {
    box-shadow: ${({ $variant }) =>
      $variant === 'ghost'
        ? 'inset 0 0 0 1px rgba(247, 244, 237, 0.7)'
        : '0 24px 44px -18px rgba(200, 169, 106, 1)'};
    color: ${({ $variant }) => ($variant === 'ghost' ? theme.colors.white : theme.colors.forest)} !important;
  }
`

export const ButtonAnchor = styled.a`
  ${baseButton}
  background: ${({ $variant }) =>
    $variant === 'ghost' ? 'transparent' : `linear-gradient(120deg, ${theme.colors.gold}, #b8974f)`};
  color: ${({ $variant }) => ($variant === 'ghost' ? theme.colors.sand : theme.colors.forest)} !important;
  border: 1px solid
    ${({ $variant }) => ($variant === 'ghost' ? 'rgba(247, 244, 237, 0.45)' : 'transparent')};
  box-shadow: ${({ $variant }) =>
    $variant === 'ghost' ? 'none' : '0 18px 34px -18px rgba(200, 169, 106, 0.95)'};

  &:hover {
    color: ${({ $variant }) => ($variant === 'ghost' ? theme.colors.white : theme.colors.forest)} !important;
  }
`

export const DarkButton = styled(Link)`
  ${baseButton}
  background: ${theme.colors.forest};
  color: ${theme.colors.sand} !important;
  box-shadow: 0 18px 34px -20px rgba(18, 33, 27, 0.9);

  &:hover {
    background: ${theme.colors.moss};
  }
`

export const DarkButtonAnchor = styled.a`
  ${baseButton}
  background: ${theme.colors.forest};
  color: ${theme.colors.sand} !important;
  box-shadow: 0 18px 34px -20px rgba(18, 33, 27, 0.9);

  &:hover {
    background: ${theme.colors.moss};
    color: ${theme.colors.sand} !important;
  }
`
