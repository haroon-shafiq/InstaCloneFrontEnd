import { UsersListDetails } from "@/dashboard/users/UsersListDetails";
import { use } from "react";

const page = ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = use(params)
    return (
        <div>
            <UsersListDetails id={id} />
        </div>
    );
};

export default page;