import { Icon } from '@iconify/react';
import React from 'react';
import Link from 'next/link';

interface ButtonProps {
    variant?: 'primary' | 'secondary' | 'outline' | 'none';
    size?: 'sm' | 'md' | 'lg' | 'none';
    withArrow?: boolean;
    icon?: string;
    iconClassName?: string;
    className?: string;
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    withArrow = false,
    icon,
    iconClassName = '',
    className = '',
    children,
    href,
    ...props
}) => {
    const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-300  gap-2 cursor-pointer";

    const variants = {
        primary: "bg-[var(--color-primary)] text-white rounded-md",
        secondary: "bg-[#8000ED0F] text-[#8000ED]  rounded-full",
        outline: "bg-[#F3E5FF] text-[#AA47FF] rounded-md",
        none: ""
    };

    const sizes = {
        sm: "px-3 py-1.5 text-xs md:px-5 md:py-2 md:text-sm",
        md: "px-4 py-2 text-sm md:px-7 md:py-3 md:text-[15px] md:h-[48px]",
        lg: "px-5 py-2.5 text-sm sm:text-base md:px-8 md:py-3.5 lg:text-xl",
        none: ""
    };

    const combinedClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    const content = (
        <>
            <span className="leading-none">{children}</span>
            {withArrow && (
                <Icon
                    icon={icon === 'topright' ? "heroicons:arrow-up-right-solid" : "fluent:ios-arrow-rtl-24-filled"}
                    className={`w-[16px] h-[16px] md:w-[20px] md:h-[20px] ${iconClassName}`}
                />
            )}
            {!withArrow && icon && (
                <Icon
                    icon={icon === 'topright' ? "lucide:arrow-up-right" : icon}
                    className={`w-[16px] h-[16px] md:w-[20px] md:h-[20px] ${iconClassName}`}
                />
            )}
        </>
    );

    if (href) {
        return (
            <Link href={href} className={combinedClasses} {...(props as any)}>
                {content}
            </Link>
        );
    }

    return (
        <button className={combinedClasses} {...(props as any)}>
            {content}
        </button>
    );
};

export default Button;
