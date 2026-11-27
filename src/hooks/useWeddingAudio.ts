import { useCallback, useEffect, useRef, useState } from 'react';

export type AudioStatus = 'unavailable' | 'paused' | 'loading' | 'playing' | 'error';

export function useWeddingAudio(src?: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<AudioStatus>(src ? 'paused' : 'unavailable');

  useEffect(() => {
    if (!src) {
      setStatus('unavailable');
      return;
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.42;
    audio.preload = 'metadata';
    audioRef.current = audio;
    setStatus('paused');

    const onPlaying = () => setStatus('playing');
    const onPause = () => setStatus('paused');
    const onWaiting = () => setStatus('loading');
    const onError = () => setStatus('error');

    audio.addEventListener('playing', onPlaying);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('playing', onPlaying);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('error', onError);
      audioRef.current = null;
    };
  }, [src]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      setStatus('loading');
      await audio.play();
      setStatus('playing');
    } catch {
      setStatus('paused');
    }
  }, []);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setStatus('paused');
  }, []);

  const toggle = useCallback(() => {
    if (status === 'playing' || status === 'loading') {
      pause();
    } else if (status === 'paused') {
      void play();
    }
  }, [pause, play, status]);

  return {
    status,
    isPlaying: status === 'playing',
    hasAudio: Boolean(src) && status !== 'error' && status !== 'unavailable',
    play,
    pause,
    toggle,
  };
}
