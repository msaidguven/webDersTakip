'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type FullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type FullscreenElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

type LockableOrientation = ScreenOrientation & {
  lock?: (type: 'landscape' | 'portrait' | 'any' | 'natural') => Promise<void>;
  unlock?: () => void;
};

function isMobilePortrait(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerHeight > window.innerWidth && window.innerWidth < 1024;
}

export function useMobileLandscapeFullscreen(
  targetRef: React.RefObject<HTMLElement | null>,
) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLandscapeRotated, setIsLandscapeRotated] = useState(false);
  const orientationLockedRef = useRef(false);

  const unlockOrientation = useCallback(() => {
    if (!orientationLockedRef.current) return;
    orientationLockedRef.current = false;
    try {
      (screen.orientation as LockableOrientation | undefined)?.unlock?.();
    } catch {
      // ignore unsupported browsers
    }
  }, []);

  const exitAllFullscreen = useCallback(async () => {
    const doc = document as FullscreenDocument;
    const fsElement = doc.fullscreenElement || doc.webkitFullscreenElement;
    if (fsElement) {
      try {
        if (typeof doc.exitFullscreen === 'function') {
          await doc.exitFullscreen();
        } else if (typeof doc.webkitExitFullscreen === 'function') {
          await doc.webkitExitFullscreen();
        }
      } catch {
        // ignore
      }
    }
    setIsFullscreen(false);
    setIsLandscapeRotated(false);
    unlockOrientation();
  }, [unlockOrientation]);

  const toggleFullscreen = useCallback(async () => {
    const el = targetRef.current as FullscreenElement | null;
    if (!el) return;

    const doc = document as FullscreenDocument;
    const fsElement = doc.fullscreenElement || doc.webkitFullscreenElement;

    if (fsElement || isFullscreen) {
      await exitAllFullscreen();
      return;
    }

    let enteredNativeFullscreen = false;
    try {
      if (typeof el.requestFullscreen === 'function') {
        await el.requestFullscreen();
        enteredNativeFullscreen = true;
      } else if (typeof el.webkitRequestFullscreen === 'function') {
        await el.webkitRequestFullscreen();
        enteredNativeFullscreen = true;
      }
    } catch {
      enteredNativeFullscreen = false;
    }

    let lockedLandscape = false;
    if (enteredNativeFullscreen) {
      try {
        const orientation = screen.orientation as LockableOrientation | undefined;
        if (typeof orientation?.lock === 'function') {
          await orientation.lock('landscape');
          lockedLandscape = true;
          orientationLockedRef.current = true;
        }
      } catch {
        lockedLandscape = false;
      }
    }

    setIsFullscreen(true);
    if (!lockedLandscape && isMobilePortrait()) {
      setIsLandscapeRotated(true);
    } else {
      setIsLandscapeRotated(false);
    }
  }, [exitAllFullscreen, isFullscreen, targetRef]);

  useEffect(() => {
    const onFsChange = () => {
      const doc = document as FullscreenDocument;
      const active = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
      if (active) {
        setIsFullscreen(true);
        if (!orientationLockedRef.current) {
          setIsLandscapeRotated(isMobilePortrait());
        }
      } else {
        setIsFullscreen(false);
        setIsLandscapeRotated(false);
        unlockOrientation();
      }
    };

    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, [unlockOrientation]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onResizeOrRotate = () => {
      if (orientationLockedRef.current) {
        setIsLandscapeRotated(false);
        return;
      }
      setIsLandscapeRotated(isMobilePortrait());
    };
    window.addEventListener('resize', onResizeOrRotate);
    window.addEventListener('orientationchange', onResizeOrRotate);
    return () => {
      window.removeEventListener('resize', onResizeOrRotate);
      window.removeEventListener('orientationchange', onResizeOrRotate);
    };
  }, [isFullscreen]);

  useEffect(() => {
    return () => {
      unlockOrientation();
    };
  }, [unlockOrientation]);

  const rotatedStyle: React.CSSProperties | undefined = isLandscapeRotated
    ? {
        position: 'fixed',
        top: '50%',
        left: '50%',
        width: '100dvh',
        height: '100dvw',
        maxWidth: 'none',
        maxHeight: 'none',
        borderRadius: 0,
        border: 'none',
        transform: 'translate(-50%, -50%) rotate(90deg)',
        zIndex: 9999,
      }
    : undefined;

  return {
    isFullscreen,
    isLandscapeRotated,
    toggleFullscreen,
    rotatedStyle,
  };
}
