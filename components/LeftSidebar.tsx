import Link from "next/link";
import { FaHome } from "react-icons/fa";
import { IoLogOut } from "react-icons/io5";

function LeftSidebar() {
  return (
    <div className="flex">
      <div className="w-1/5 px-5 py-2">
        <ul className="space-y-6">
          <li className="bg-main py-3 px-3 rounded-xl">
            <Link
              href="/"
              className="text-[16px] font-bold flex items-center space-x-4"
            >
              <FaHome />
              <span>Home</span>
            </Link>
          </li>
          <li className="bg-primary py-3 px-3 rounded-xl">
            <Link
              href="/"
              className="text-[16px] font-bold flex items-center space-x-4"
            >
              <FaHome />
              <span>Tags</span>
            </Link>
          </li>
          <li className="bg-primary py-3 px-3 rounded-xl">
            <Link
              href="/"
              className="text-[16px] font-bold flex items-center space-x-4"
            >
              <FaHome />
              <span>Newest</span>
            </Link>
          </li>
          <li className="bg-primary py-3 px-3 rounded-xl">
            <Link
              href="/"
              className="text-[16px] font-bold flex items-center space-x-4"
            >
              <FaHome />
              <span>Ask a new discussion</span>
            </Link>
          </li>
          <li className="bg-primary py-3 px-3 rounded-xl">
            <Link
              href="/"
              className="text-[16px] font-bold flex items-center space-x-4"
            >
              <FaHome />
              <span>Popular</span>
            </Link>
          </li>
          <li className="bg-red-500 py-3 px-3 rounded-xl">
            <Link
              href="/"
              className="text-[16px] font-bold flex items-center space-x-4"
            >
              <IoLogOut />
              <span>Logout</span>
            </Link>
          </li>
        </ul>
      </div>
      <div className="w-3/5">2</div>
      <div className="w-1/5">3</div>
    </div>
  );
}

export default LeftSidebar;
