import Sidebar from "@/src/components/Sidebar";

const DashboardLayoutPage = ({children}:{children:React.ReactNode}) => {
    return (
        <div className="flex">
            <Sidebar></Sidebar>
            {
                children
            }
        </div>
    );
};

export default DashboardLayoutPage;