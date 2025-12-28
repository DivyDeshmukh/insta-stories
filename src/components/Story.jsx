import React from 'react'

const Story = ({ openStory, story, index, leftSwipe, rightSwipe, setActiveIndex, setIsImageLoaded }) => {
  const isOpen = openStory === story.id;

  return (
    <>
        {isOpen && (
            <div className='fixed inset-0 z-50 bg-black'>
                {/* Left Tap */}
                <div 
                    className='absolute left-0 top-0 z-20 h-full w-1/2'
                    onClick={() => leftSwipe(index-1)}
                />

                {/* Image */}
                <img
                    src={story.imgUrl}
                    alt="story"
                    className="h-full w-full object-cover"
                    onLoad={() => setIsImageLoaded(true)}
                />

                {/* Close Button */}
                <button
                    className='absolute right-4 top-3 z-1000 text-black font-bold text-xl'
                    onClick={() => {
                        setActiveIndex(null);
                        setIsImageLoaded(false);
                    }}
                >X</button>

                {/* Right Tap */}
                <div 
                    className='absolute right-0 top-0 z-20 h-full w-1/2'
                    onClick={() => rightSwipe(index+1)}
                />
            </div>
        )}

        {/* Thumbnail Part */}
        {
            !isOpen && (
                <div 
                    className='h-57.5 w-26 shrink-0 rounded-xl border-2 border-amber-500 overflow-hidden cursor-pointer'
                    onClick={() => {
                        setIsImageLoaded(false)
                        setActiveIndex(index)
                    }}
                >
                    <img src={story.imgUrl} alt="story" className='h-full w-full object-cover'
                     />
                </div>
            )
        }
    </>
  );
}

export default Story