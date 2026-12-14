import { CreditCard } from "lucide-react";

const CreditsDisplay = ({ credits }) => {
    return (
        <div className="flex items-center gap-1 bg-[#007979]/50 text-white px-3 py-2 rounded-full hover:bg-[#007979]/70 transition-colors cursor-pointer">
            <CreditCard size={16} />
            <span className="font-semibold">{credits}</span>
            <span className="text-sm">Credits</span>
        </div>
    )


}

export default CreditsDisplay;