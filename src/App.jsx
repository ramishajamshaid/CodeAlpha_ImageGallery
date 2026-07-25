import { useState, useEffect } from 'react'
import ImageCard from './components/ImageCard'
import images from './data/imagesData'
import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';

function App() {
  const [showLighterBox, setShowLighterBox] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [category, setCategory] = useState("all");

  const filteredImages = category === "all" ? images : images.filter(img => img.category === category);
  console.log(filteredImages);


  useEffect(() => {
    if (showLighterBox) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => {
      document.body.classList.remove("overflow-hidden");
    }
  }, [showLighterBox])

  const handleClose = () => {
    setShowLighterBox(false);
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => prev === 0 ? images.length - 1 : prev - 1);
  }


  return (
    <>
      <NavBar
        category={category}
        setCategory={setCategory}
      />
      <main className='relative flex flex-col items-center'>
        <HeroSection
          category={category}
          count={filteredImages.length}
        />

        <div className="h-px bg-(--border)"></div>

        <section className="grid grid-cols-1 grid-rows-auto gap-5 p-6 md:grid-cols-2 lg:grid-cols-3">
          {
            filteredImages.map((img, index) => {
              return (
                <ImageCard
                  key={img.id}
                  imgId={img.id}
                  imgSrc={img.src}
                  category={img.category}
                  cardOnClick={() => {
                    setCurrentIndex(index)
                    setShowLighterBox(true)
                  }}
                  title={img.title}
                />
              )
            })
          }
        </section>

        {showLighterBox &&
          (<div className='w-full h-full fixed top-0 left-0 p-2 bg-(--bg) flex flex-col justify-center items-center gap-1.5'>
            <div className='max-w-3xl w-full m-0 flex justify-between items-center p-2 px-5'>
              <h1 className='text-(--text-muted) text-lg font-serif'>
                {filteredImages[currentIndex].title}
              </h1>
              <button className='text-(--text-muted) cursor-pointer' onClick={handleClose}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x-icon lucide-x"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
              </button>
            </div>
            <div className='w-full flex justify-center relative'>
              <img src={filteredImages[currentIndex].src} className='max-w-[90%] max-h-[80vh] object-contain rounded-lg' />
            </div>
            <div className='w-24 flex justify-between items-center gap-3'>
              <button
                className='text-(--text-muted) cursor-pointer hover:text-(--accent) transition'
                onClick={handlePrev}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left-icon lucide-chevron-left"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button
                className='text-(--text-muted) cursor-pointer hover:text-(--accent) transition'
                onClick={handleNext}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </div>
          </div>)
        }
      </main>
    </>
  )
}

export default App
