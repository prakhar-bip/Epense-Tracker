import React, { useRef, useState } from 'react'
import {LuUser , LuTrash , LuUpload} from 'react-icons/lu';
const ProfilePhotoSelector = ({image , setImage}) => {
    const inputRef = useRef(null)
    const [previewURL,setPreview] = useState(null)

    const handleImageChange = (event) => {
        const file = event.target.files[0]

        if(file){
            setImage(file)
        }

        const preview = URL.createObjectURL(file)
        setPreview(preview)

    };

    const handleRemoveImage = () =>{
        setImage(null);
        setPreview(null);
    };

    const onChooseFile = () => {
        inputRef.current.click();
    }
  return (
    <div className='mb-6 flex justify-center'>
        <input
            type='file'
            accept='image/*'
            className='hidden'
            onChange={handleImageChange}
            ref={inputRef}
        />

        {
            !image ? (
                <div className='w-20 h-20 flex items-center bg-purple-100 justify-center relative rounded-full'>
                    <LuUser className='text-4xl text-primary' />

                    <button type='button' aria-label="Upload file" className='w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full absolute -bottom-1 -right-0' onClick={onChooseFile}>
                    <LuUpload size={18}/>
                    </button>
                </div>
            ) : (
                <div className='relative'>
                    <img src={previewURL} alt="Profile Photo" className='w-20 h-20 object-cover rounded-full' />

                    <button onClick={handleRemoveImage} type='button' className='w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full absolute -bottom-1 -right-1'><LuTrash /></button>
                </div>
            )
        }
    </div>
  )
}

export default ProfilePhotoSelector