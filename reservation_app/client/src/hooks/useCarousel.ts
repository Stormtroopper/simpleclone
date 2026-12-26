import {useEffect,useState} from 'react';
export const useCarousel=(total:number, delayMs:number)=>{
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    useEffect(() => {
    if (isPaused) return
    const id = setInterval(() => setCurrentIndex((i) => (i + 1) % total), delayMs)
    return () => clearInterval(id)
  }, [isPaused, total, delayMs])

  return {
    index: currentIndex,
    goTo: setCurrentIndex,
    next: () => setCurrentIndex((i) => (i + 1) % total),
    prev: () => setCurrentIndex((i) => (i - 1 + total) % total),
    pause: () => setIsPaused(true),
    resume: () => setIsPaused(false),
  }
}