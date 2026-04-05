import Image from 'next/image';
import Button from '../global/Button';

const PaymentHeader = () => {
    return (
        <header className="w-full bg-white border-b border-gray-100 sm:py-4">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Image
                        src="/Logo/dodgevpn-logo.png"
                        alt="DodgeVPN Logo"
                        width={40}
                        height={40}
                        className="object-contain"
                    />
                    <span className="text-xl font-bold text-[#1A0033]">Dodge<span className="text-[#8000ED]">VPN</span></span>
                </div>

                <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 hidden sm:block">Already had an account?</span>
                    <Button
                        variant="primary"
                        size="md"
                        href="/login"
                    >
                        Log in
                    </Button>
                </div>
            </div>
        </header>
    );
};

export default PaymentHeader;
