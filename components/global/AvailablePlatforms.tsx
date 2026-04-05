import AvailableOn from "./AvailableOn";
interface AvailablePlatformsProps {
    title?: string;
    showTitle?: boolean;
}

const AvailablePlatforms: React.FC<AvailablePlatformsProps> = ({
    title = "Available on",
    showTitle = true
}) => {
    return (
        <section className="mx-auto px-4 max-w-350 ">
            <AvailableOn
                variant="card"
                title={title}
                showTitle={showTitle}
                className="items-center justify-center text-center"
                listClassName="justify-center flex-wrap"
                showNames={true}
            />
        </section>
    );
};

export default AvailablePlatforms;
