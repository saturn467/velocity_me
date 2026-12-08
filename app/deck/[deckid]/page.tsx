const async Page = ({ params }) => {
    const {id} = await params;
    const words = [{front: "chat", back: "cat"}]; //will be query
    return (
        <div>
            <h1>words table goes here</h1>
        </div>
    );
}