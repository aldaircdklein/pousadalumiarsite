/**
 * Ação secundária para usar sobre fundo claro (branco/areia).
 * Substitui o `$variant="ghost"` do Button (pensado para fundo escuro),
 * garantindo contraste AA: texto e borda em verde-mata.
 */
export const SecondaryAction = styled.a`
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
  cursor: pointer;
  background: ${theme.colors.white};
  color: ${theme.colors.forest} !important;
  border: 1px solid rgba(18, 33, 27, 0.35);
  box-shadow: ${theme.shadows.soft};
  transition: transform ${theme.motion.fast}, box-shadow ${theme.motion.fast},
    border-color ${theme.motion.fast}, background ${theme.motion.fast}, color ${theme.motion.fast};

  svg {
    color: ${theme.colors.moss};
    transition: color ${theme.motion.fast};
  }

  &:hover {
    transform: translateY(-2px);
    border-color: ${theme.colors.forest};
    background: ${theme.colors.forest};
    color: ${theme.colors.sand} !important;
    box-shadow: ${theme.shadows.medium};

    svg {
      color: ${theme.colors.goldSoft};
    }
  }

  &:active {
    transform: translateY(0);
  }
`

export const InfoBox = styled.div`