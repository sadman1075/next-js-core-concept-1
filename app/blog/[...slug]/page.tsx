
const CatchAllRoutes =async ({params}:{params:Promise<{slug:string[]}>}) => {
    const {slug}=await params
    return (
        <div>
            <h1 className="text-4xl font-bold">CatchAllRoutes:{slug}</h1>
        </div>
    );
};

export default CatchAllRoutes;