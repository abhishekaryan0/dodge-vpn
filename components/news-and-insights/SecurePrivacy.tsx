import React from 'react'
import Image from 'next/image'
import Button from '@/components/global/Button'

const SecurePrivacy = () => {
    return (
        <div className="bg-gray-50 rounded-3xl p-8 flex flex-col items-center text-center gap-6 border border-gray-100 shadow-sm relative overflow-hidden">
            {/* Decorative Background Shape */}
            <div className="absolute top-[-20%] right-[-20%] w-40 h-40 rounded-full blur-3xl -z-10" />

            <div className="relative w-24 h-24 sm:w-32 sm:h-32">
                <Image
                    src="/Logo/secure.png"
                    alt="Privacy Protection"
                    fill
                    className="object-contain opacity-40 "
                />
            </div>
            <div className="flex flex-col gap-2">
                <h4 className="text-base sm:text-2xl font-semibold text-black">Secure your privacy</h4>
                <p className="text-gray-600 text-sm">
                    Surfshark's all-in-one cybersecurity suite lets you unlock greater safety, privacy, and freedom across the web.
                </p>
            </div>
            <Button href="/download" variant='primary' withArrow className='w-full' >
                Get Dodge VPN
            </Button>
        </div>
    )
}

export default SecurePrivacy
