import { keyframes } from '@mui/material/styles';
import {
  Box,
  Dialog as MuiDialog,
  IconButton,
  Typography
} from '@mui/material';
import { styled } from 'theme/utils';

const MOTION_MS = 350;
const SLIDE_OFFSET = '20px';

const slideUp = keyframes`
  from {
    transform: translateY(${SLIDE_OFFSET});
  }
  to {
    transform: translateY(0);
  }
`;

export const Wrapper = styled(MuiDialog)`
  .MuiDialog-paper {
    position: relative;
    box-sizing: border-box;
    width: calc(100% - 32px);
    max-width: 600px;
    margin: 16px;
    background-color: ${(props) => props.theme.palette.background.paper};
    background-image: none;
    color: ${(props) => props.theme.palette.text.primary};
  }

  @media (prefers-reduced-motion: no-preference) {
    .MuiDialog-paper {
      animation: ${slideUp} ${MOTION_MS}ms ease-out both;
    }
  }
`;

export const Close = styled(IconButton)`
  position: absolute;
  right: 8px;
  top: 8px;
  z-index: 1;
  color: ${(props) => props.theme.palette.text.primary};

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.palette.primary.main};
    outline-offset: 2px;
  }
`;

export const Body = styled(Box)`
  padding: 20px 20px 28px;

  ${(props) => props.theme.breakpoints.up('sm')} {
    padding: 24px 24px 32px;
  }
`;

export const Message = styled(Typography)`
  && {
    margin: 0 40px 24px 0;
    color: ${(props) => props.theme.palette.text.primary};
    font-family: ${(props) => props.theme.typography.fontFamily};
    font-size: 1.125rem;
    font-weight: 400;
    line-height: 1.5;
  }
`;

export const SignupFrame = styled('iframe')`
  display: block;
  width: 100%;
  max-width: 540px;
  height: 420px;
  margin-left: auto;
  margin-right: auto;
  border: 0;

  ${(props) => props.theme.breakpoints.up('sm')} {
    height: 320px;
  }
`;
