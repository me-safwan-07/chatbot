import { HardDriveIcon } from "@chatbot/ui/icons/HardDriveIcon";
import { EmojiOrImageIcon } from "@chatbot/ui/components/EmojiOrImageIcon";
import Link from "next/link";

export const DashboardHeader = () => {
    return (
        <div className="flex w-full border-b justify-center bg-gray-1 dark:bg-gray-2">
            <div className="">
                <Link href="/typebots" data-testid="typebot-logo">
                    <EmojiOrImageIcon
                        // icon={"icon"}
                        className="size-6.25 text-2xl"
                        defaultIcon={<HardDriveIcon className="size-full" />}
                    />
                </Link>
            </div>
        </div>
    )
}