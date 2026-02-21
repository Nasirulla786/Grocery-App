import { auth } from "@/auth";
import AdminDashBoard from "@/components/AdminDashBoard";
import DeliveryDashBoard from "@/components/DeliveryDashBoard";
import EditMobileRole from "@/components/edit-mobile-page/page";
import Homepage from "@/components/Homepage/page";
import Nav from "@/components/navbar/page";
import UserDashboard from "@/components/UserDashboard";
import connectDB from "@/lib/db";
import User from "@/models/user.model";
import Image from "next/image";
import { redirect } from "next/navigation";

export default async function Home() {
  await connectDB();
  const session = await auth();
  const user = await User.findOne({ email: session?.user?.email });
  if (!user) {
    redirect("/login");
  }

  const isComplete =
    !user?.role || !user?.mobile || (!user?.mobile && user?.role == "user");
  if (isComplete) {
    return <EditMobileRole />;
  }

  const data = JSON.parse(JSON.stringify(user));

  return (
    <div>
      <Nav data={data} />
     

      {
        user.role=="user"?(<UserDashboard />):user.role=="admin"?(<AdminDashBoard />):<DeliveryDashBoard />
      }

    </div>
  );
}
