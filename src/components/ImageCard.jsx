import React from 'react'
import image1 from '/images/image1-animal.jpg'

function ImageCard({category, cardOnClick, imgId, imgSrc={image1},title="Hello Kitty"}) {
  return (
    <div className='flex flex-col justify-center items-center gap-1.5 h-72 rounded-lg p-2 hover:border hover:border-(--border-hover) hover:scale-102 hover:shadow-[0px_2px_8px_8px_rgba(200,169,110,0.15)] cursor-pointer transition' category={category} onClick={cardOnClick} id={imgId}>
      <div className='w-full flex justify-start items-center'>
        <h1 className='text-(--text-muted) font-serif text-lg'>{title}</h1>
      </div>
      <div className='w-full h-60 object-cover flex justify-center items-center'>
        <img 
          src={imgSrc}
          loading='eager' 
          className='w-full max-w-87.5 min-w-62.5 h-full max-h-62.5 min-h-37.5 object-cover rounded-lg'
        />
      </div>
    </div>
  )
}

export default ImageCard
