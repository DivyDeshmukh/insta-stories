import React, { useEffect, useRef, useState } from 'react'
import { AUTO_ADVANCE_MS, stories } from '../data/data'
import Story from './Story'

const Stories = () => {

    const [activeIndex, setActiveIndex] = useState(null);
    const [isImageLoaded, setIsImageLoaded] = useState(false);

    const timerRef = useRef(null);

    const openStory = activeIndex !== null ? stories[activeIndex]?.id : null;

    const clearTimer = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }

    // it is because we will start auto-advance only once image gets loaded
    useEffect(() => {
        if (activeIndex === null || !isImageLoaded) return;

        clearTimer();

        timerRef.current = setTimeout(() => {
            if (activeIndex < stories.length-1) {
                setIsImageLoaded(false);
                setActiveIndex(prev => prev+1);
            } else {
                setActiveIndex(null);
            }
        }, AUTO_ADVANCE_MS);

        return clearTimer;
    }, [isImageLoaded, activeIndex]);

     const leftSwipe = (index) => {
        if (index < 0) return
        clearTimer()
        setIsImageLoaded(false)
        setActiveIndex(index)
    }

    const rightSwipe = (index) => {
        if (index >= stories.length) {
            setActiveIndex(null)
            return
        }
        clearTimer()
        setIsImageLoaded(false)
        setActiveIndex(index)
    }

  return (
    <div className='relative w-full'>
        <div className='flex gap-4 overflow-x-auto px-4 py-3'>
            {
                stories?.map((story, index) => (
                    <Story 
                        openStory={openStory}
                        index={index} 
                        story={story} 
                        leftSwipe={leftSwipe} 
                        rightSwipe={rightSwipe}  
                        key={story.id} 
                        setActiveIndex={setActiveIndex}
                        setIsImageLoaded={setIsImageLoaded}
                    />
                ))
            }
        </div>
    </div>
  )
}

export default Stories