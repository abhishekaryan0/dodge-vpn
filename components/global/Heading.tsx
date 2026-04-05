import React from 'react';

interface HeadingProps {
    pageTitle?: string;
    sectionTitle?: string;
    cardTitle?: string;
    description?: string;
    align?: 'left' | 'center';
    titleColor?: string;
    highlightColor?: string;
    descColor?: string;
    descSize?: string;
    titleLeading?: string;
    descLeading?: string;
    className?: string;
    titleHighlights?: number[];
    titleBreaks?: number[];
    descHighlights?: number[];
    descBreaks?: number[];
    replacements?: Record<string, React.ReactNode>;
}

const Heading: React.FC<HeadingProps> = ({
    pageTitle,
    sectionTitle,
    cardTitle,
    description,
    align = 'left',
    titleColor = 'text-black',
    highlightColor = 'text-[var(--color-primary)]',
    descColor = 'text-gray-500',
    descSize,
    titleLeading,
    descLeading,
    className = '',
    titleHighlights = [],
    titleBreaks = [],
    descHighlights = [],
    descBreaks = [],
    replacements
}) => {
    const alignmentClasses = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

    const renderFormattedText = (text: string, highlights: number[], breaks: number[]) => {
        return text.split(' ').map((word, index) => (
            <React.Fragment key={index}>
                <span className={`inline-flex items-center ${highlights.includes(index) ? highlightColor : ''}`}>
                    {replacements && replacements[word] ? replacements[word] : word}
                </span>
                {index < text.split(' ').length - 1 && ' '}
                {breaks.includes(index) && <br className="hidden sm:block" />}
            </React.Fragment>
        ));
    };

    return (
        <div className={`flex flex-col ${alignmentClasses} ${className} max-w-4xl`}>
            {pageTitle && (
                <h1 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold ${titleLeading || 'leading-[1.2]'} ${titleColor}`}>
                    {renderFormattedText(pageTitle, titleHighlights, titleBreaks)}
                </h1>
            )}
            {sectionTitle && (
                <h2 className={`text-lg sm:text-2xl md:text-3xl lg:text-[36px] font-semibold ${titleLeading || 'leading-[1.2]'} ${titleColor}`}>
                    {renderFormattedText(sectionTitle, titleHighlights, titleBreaks)}
                </h2>
            )}
            {cardTitle && (
                <h3 className={`text-base sm:text-xl lg:text-2xl font-semibold ${titleColor}`}>
                    {renderFormattedText(cardTitle, titleHighlights, titleBreaks)}
                </h3>
            )}
            {description && (
                <p className={`sm:mt-3 xl:mt-4 mt-2 ${descSize || 'text-xs sm:text-sm lg:text-base'} font-normal ${descLeading || 'leading-relaxed'} ${descColor}`}>
                    {renderFormattedText(description, descHighlights, descBreaks)}
                </p>
            )}
        </div>
    );
};

export default Heading;
