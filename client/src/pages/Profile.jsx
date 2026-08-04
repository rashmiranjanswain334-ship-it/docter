import { useAuth } from "../context/AuthContext";
import { HiOutlineUserCircle, HiOutlineMail, HiOutlinePhone, HiOutlineBadgeCheck } from "react-icons/hi";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="container-page py-16 max-w-lg">
      <div className="card p-8 text-center">
        <div className="h-20 w-20 rounded-full bg-clinical-500 text-white flex items-center justify-center mx-auto font-display text-2xl font-semibold">
          {user?.name?.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()}
        </div>
        <h1 className="font-display text-2xl font-semibold text-ink mt-4">{user?.name}</h1>
        <span className="badge bg-clinical-100 text-clinical-700 mt-2 capitalize">{user?.role}</span>

        <div className="mt-6 space-y-3 text-left">
          <div className="flex items-center gap-3 text-sm text-dusk-600">
            <HiOutlineMail className="text-dusk-400" /> {user?.email}
          </div>
          {user?.phone && (
            <div className="flex items-center gap-3 text-sm text-dusk-600">
              <HiOutlinePhone className="text-dusk-400" /> {user.phone}
            </div>
          )}
          <div className="flex items-center gap-3 text-sm text-dusk-600">
            <HiOutlineBadgeCheck className="text-dusk-400" /> Account role: <span className="capitalize font-medium">{user?.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
