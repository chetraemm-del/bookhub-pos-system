import React from 'react'
import { IoCloseCircle } from 'react-icons/io5'

function Modal({open, onClose, title, children}) {
  return (
   <>
   <div className={`fixed inset-0 z-50 flex items-center justify-center bg-[#303D27]/35 px-4 py-6 backdrop-blur-sm transition-all duration-200 ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
                    <div className={`relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#E9E5DC] bg-white p-5 shadow-2xl transition-all duration-200 sm:p-6 ${open ? "scale-100" : "scale-95"}`}>
                            <div className='relative flex items-center justify-between gap-4 border-b border-[#E9E5DC] pb-4'>
                                    <h1 className='text-lg font-semibold text-[#303D27] sm:text-xl'>{title || ""}</h1>
                                    <button type="button" aria-label="Close dialog" onClick={onClose} className='grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xl text-[#A65C5C] transition-colors hover:bg-[#F6E8E7]'>
                                        <IoCloseCircle />
                                    </button>
                            </div>
                            <div className='pt-4'>
                                    {children}
                            </div>
                    </div>
            </div>
   </>
  )
}

export default Modal
