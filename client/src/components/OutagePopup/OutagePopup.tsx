import CloseIcon from '@mui/icons-material/Close';
import { useEffect, useRef, useState } from 'react';
import * as s from './OutagePopup.styled';
import {
  OUTAGE_POPUP_DISMISSED_KEY,
  OUTAGE_POPUP_FORM_SRC,
  OUTAGE_POPUP_FORM_TITLE,
  OUTAGE_POPUP_HEADING_ID,
  OUTAGE_POPUP_MESSAGE,
  SHOW_OUTAGE_POPUP
} from './outagePopupContent';

const APPEAR_DELAY_MS = 500;
const MOTION_MS = 350;

function readDismissed(): boolean {
  try {
    return sessionStorage.getItem(OUTAGE_POPUP_DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

function rememberDismissal(): void {
  try {
    sessionStorage.setItem(OUTAGE_POPUP_DISMISSED_KEY, '1');
  } catch {
    // Storage can throw in private mode. The popup still closes for this view.
  }
}

const OutagePopup = () => {
  const [open, setOpen] = useState(false);
  const paperRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!SHOW_OUTAGE_POPUP || readDismissed()) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      previouslyFocusedRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setOpen(true);
    }, APPEAR_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      paperRef.current?.focus();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [open]);

  const handleDismiss = () => {
    rememberDismissal();
    setOpen(false);
    window.setTimeout(() => {
      previouslyFocusedRef.current?.focus();
    }, MOTION_MS);
  };

  if (!SHOW_OUTAGE_POPUP) {
    return null;
  }

  return (
    <s.Wrapper
      open={open}
      onClose={handleDismiss}
      aria-labelledby={OUTAGE_POPUP_HEADING_ID}
      scroll="paper"
      transitionDuration={MOTION_MS}
      TransitionProps={{
        easing: { enter: 'ease-out', exit: 'ease-out' }
      }}
      PaperProps={{
        'aria-modal': true,
        tabIndex: -1,
        ref: paperRef
      }}
    >
      <s.Close aria-label="Close" onClick={handleDismiss}>
        <CloseIcon />
      </s.Close>
      <s.Body>
        <s.Message id={OUTAGE_POPUP_HEADING_ID} component="h2" variant="body1">
          {OUTAGE_POPUP_MESSAGE}
        </s.Message>
        <s.SignupFrame
          title={OUTAGE_POPUP_FORM_TITLE}
          src={OUTAGE_POPUP_FORM_SRC}
          width={540}
          height={305}
          frameBorder="0"
          scrolling="auto"
          allowFullScreen
        />
      </s.Body>
    </s.Wrapper>
  );
};

export default OutagePopup;
