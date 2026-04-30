
import { Outlet } from "react-router-dom"
function UnauthLayout() {
    return (
        <div className="h-screen w-full grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-blue-700 text-white px-2 py-5 sm:p-12 flex justify-center items-center">
                <div className="sm:max-w-[600px]">
                    <h1 className="text-[30px] sm:text-[70px] font-semibold leading-none mb-5">Stronger Together with Smart Savings</h1>
                <p className="text-base mb-5">Create groups, save together, and support each other with easy loans and clear records.</p>
                <ul className="grid-cols-2 grid gap-5">
                    <li className="bg-white/10 px-3 py-2 rounded-[5px] text-xs sm:text-sm">Simple group management</li>
                    <li className="bg-white/10 px-3 py-2 rounded-[5px] text-xs sm:text-sm">Fair loan system</li>
                    <li className="bg-white/10 px-3 py-2 rounded-[5px] text-xs sm:text-sm">Community-driven decisions</li>
                    <li className="bg-white/10 px-3 py-2 rounded-[5px] text-xs sm:text-sm">Real-time updates</li>
                </ul>
                </div>
            </div>
            <div className="flex justify-center items-center">
                <div className="sm:max-w-[500px] mx-2">
                    <h1 className="mb-5">Bachat Samiti</h1>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default UnauthLayout