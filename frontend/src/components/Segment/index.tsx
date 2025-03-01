export const Segment = ({
    title,
    size,
    description,
    children
}: {
    title: React.ReactNode;
    size?: 1 | 2;
    description?: string;
    children: React.ReactNode;
}) => {
    return (
        <div>
            {size === 1 ? <h1>{title}</h1> : <h2>{title}</h2>}
            {description && <p>{description}</p>}
            {children && <div>{children}</div>}
        </div>
    );
};
