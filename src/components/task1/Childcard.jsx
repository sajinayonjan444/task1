import React from 'react'

const Childcard = ({title, subtitle, description,images,bgColor,side}) => {
    
  return (
    
        <div className={`relative flex p-6 lg:p-10 items-center gap-6  rounded-[30px] overflow-visible  lg: h-[350px] ${bgColor} `}>
            <div className={`absolute    ${side==="left"?"lg:-left-14 -left-5 lg:-bottom-10 -bottom-9":"lg:-right-3 -right-4 lg:-bottom-21 -bottom-13"}`}>
                <img src={images} alt={title} className="lg:w-[268px] w-[205px]" />
                
            </div>
            
            <div className={`mt-2  text-white ${side==="left"?"ml-40":"mr-40"}`}>
                <h2 className='lg:text-3xl text-[15px] font-semibold'>{title}</h2>
                <p className=' lg:text-2xl text-[12px] lg:mt-3 mt-1'>{subtitle}</p>
                <p className='lg:text-[17px] text-[12px] lg:mt-5 mt-3'>{description}</p>
            </div>

        </div>


    
  )
}

export default Childcard